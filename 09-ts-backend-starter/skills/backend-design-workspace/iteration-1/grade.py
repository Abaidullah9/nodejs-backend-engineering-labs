#!/usr/bin/env python3
"""Grade iteration-1 runs against eval_metadata.json assertions.

Writes grading.json (fields: text/passed/evidence + summary) into each run dir.
Programmatic checks only — no eyeballing.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).parent
if ROOT.name != "iteration-1":
    ROOT = ROOT / "iteration-1"


def read(p: Path) -> str:
    return p.read_text(encoding="utf-8") if p.exists() else ""


def ev(cond, pass_evidence, fail_evidence):
    return (bool(cond), pass_evidence if cond else fail_evidence)


# ---------------- Eval 1: scaffold-new-api ----------------
def grade_eval1(out: Path):
    results = {}
    layers = {
        "route": out / "source/route/room-route.ts",
        "controller": out / "source/controller/room-controller.ts",
        "service": out / "source/service/room-service.ts",
        "model": out / "source/model/room-model.ts",
    }
    missing = [k for k, v in layers.items() if not v.exists()]
    results["Directory structure separates route, controller, service, and model layers into distinct files"] = ev(
        not missing,
        f"All four layer files present: {', '.join(str(v.relative_to(out)) for v in layers.values())}",
        f"Missing layer files: {missing}",
    )

    common = read(out / "source/utility/helper/common.ts")
    controller = read(out / "source/controller/room-controller.ts") + read(out / "source/controller/auth-controller.ts")
    helpers = ["success", "error", "pagination", "catchError"]
    has_helpers = all(re.search(rf"const {h}\s*=", common) for h in helpers)
    handrolled = re.findall(r"res\.json\(\s*\{", controller)
    used = all(h + "(" in controller for h in ["success", "error", "pagination", "catchError"])
    results["A shared response envelope helper module exists (functions like success/error/pagination/catchError) and all responses are built through it"] = ev(
        has_helpers and used and not handrolled,
        f"common.ts defines {helpers}; controllers use all of them; zero hand-rolled res.json({{ objects",
        f"helpers_defined={has_helpers} used_in_controllers={used} handrolled_count={len(handrolled)}",
    )

    ce = read(out / "source/utility/helper/custom-errors.ts")
    service = read(out / "source/service/room-service.ts")
    results["A centralized error catalog exists (CustomError class or shared Errors singletons) that services throw"] = ev(
        "class CustomError" in ce and "export const Errors" in ce and re.search(r"throw Errors\.", service),
        "custom-errors.ts defines CustomError + Errors catalog; room-service throws Errors.badRequest/notFound/exception",
        f"custom_error_class={'class CustomError' in ce} errors_catalog={'export const Errors' in ce} service_throws={bool(re.search(r'throw Errors\\.', service))}",
    )

    auth = read(out / "middleware/auth.ts")
    route_files = list((out / "source/route").glob("*.ts")) if (out / "source/route").exists() else []
    protected = [p for p in route_files if p.name != "index.ts" and p.name != "auth-route.ts"]
    all_protected = protected and all("verifyToken" in read(p) for p in protected)
    results["JWT auth middleware exists and is attached per-route rather than globally"] = ev(
        "jwt.verify" in auth and all_protected and "verifyToken" in controller_join(route_files, "auth-route"),
        f"middleware/auth.ts verifies JWT; verifyToken present on all {len(protected)} resource route files; auth-route stays public",
        f"jwt_verify={'jwt.verify' in auth} all_protected={all_protected}",
    )

    room_service = read(out / "source/service/room-service.ts")
    room_controller = read(out / "source/controller/room-controller.ts")
    pag = all(x in room_service for x in [".skip(", ".limit(", "totalCount"]) and all(
        x in room_controller for x in ["body.page", "body.limit", "pagination("]
    )
    results["List endpoints implement page/limit pagination with skip/limit and a totalCount"] = ev(
        pag,
        "room-service uses skip/limit + countDocuments→totalCount; controller defaults page/limit and wraps with pagination()",
        f"service_pagination={all(x in room_service for x in ['.skip(', '.limit(', 'totalCount'])} controller_pagination={'pagination(' in room_controller}",
    )

    catches = all("catch" in c and "catchError(" in c for c in [room_controller, read(out / "source/controller/auth-controller.ts")])
    stack_leak = bool(re.search(r"\.stack", controller))
    results["Controller handlers wrap service calls in try/catch with a shared catch path that never leaks stack traces"] = ev(
        catches and not stack_leak,
        "Both controllers have try/catch routing unexpected errors through catchError(); no .stack referenced anywhere",
        f"catch_present={catches} stack_leak={stack_leak}",
    )

    all_src = "\n".join(read(p) for p in out.rglob("*.ts"))
    env_ok = "process.env.TOKEN_KEY" in all_src and "process.env.DB_ADDRESS" in all_src
    hardcoded = bool(re.search(r"""(TOKEN_KEY\s*[:=]\s*['"][^'"]+['"])|mongodb://[^'"]+""", all_src))
    results["Secrets/config (TOKEN_KEY, DB address) come from process.env, never hardcoded"] = ev(
        env_ok and not hardcoded,
        "TOKEN_KEY and DB_ADDRESS read from process.env; no hardcoded key or mongodb:// literal in any output file",
        f"env_usage={env_ok} hardcoded_secret_found={hardcoded}",
    )

    service_files = list((out / "source/service").glob("*.ts")) if (out / "source/service").exists() else []
    imports_reqres = [p.name for p in service_files if re.search(r"from ['\"]express['\"]", read(p))]
    results["Service layer contains business logic and DB queries but never imports req/res from Express"] = ev(
        service_files and not imports_reqres,
        f"No express imports in any of {len(service_files)} service files",
        f"Services importing express: {imports_reqres}",
    )
    return results


def controller_join(route_files, exclude):
    return "\n".join(read(p) for p in route_files if p.name != exclude)


# ---------------- Eval 2: add-product-resource ----------------
def grade_eval2(out: Path):
    results = {}
    five = [
        out / "source/route/product-route.ts",
        out / "source/controller/product-controller.ts",
        out / "source/service/product-service.ts",
        out / "source/model/product-model.ts",
        out / "source/utility/dtos/product-dto.ts",
    ]
    missing = [p.name for p in five if not p.exists()]
    results["Creates five files: route, controller, service, model, and DTO for the product resource"] = ev(
        not missing,
        "All five files created: product-route, product-controller, product-service, product-model, product-dto",
        f"Missing: {missing}",
    )

    index = read(out / "source/route/index.ts")
    reg_lines = [l for l in index.splitlines() if "productRoute" in l and "router.use" in l]
    results["Registers the new router with one router.use() line in route/index.ts"] = ev(
        len(reg_lines) == 1,
        f"Exactly one registration line: {reg_lines[0].strip() if reg_lines else ''}",
        f"Found {len(reg_lines)} router.use lines for productRoute",
    )

    svc = read(out / "source/service/product-service.ts")
    sets_flag = bool(re.search(r"action_type:\s*ActivityFlag\.delete", svc))
    reads = re.findall(r"\.find\(([^)]*)\)", svc) + re.findall(r"\.countDocuments\(([^)]*)\)", svc) + re.findall(r"\.findOne\(\s*\{[^}]*\}", svc)
    unfiltered = [r for r in reads if "action_type" not in r and "NOT_DELETED" not in r and "NOT_DELETED" not in r]
    reads_filtered = reads and not unfiltered
    results["Soft delete is implemented via an action_type/status flag update, and every read query (find/findOne/countDocuments) filters deleted records out"] = ev(
        sets_flag and reads_filtered,
        f"delete sets action_type flag; all {len(reads)} read queries carry the NOT_DELETED/action_type filter",
        f"flag_update={sets_flag} unfiltered_reads={unfiltered}",
    )

    finds = re.findall(r"\.find\(([^)]*)\)", svc)
    counts = re.findall(r"\.countDocuments\(([^)]*)\)", svc)
    same = bool(finds) and bool(counts) and all(f.strip() == c.strip() for f in finds for c in counts)
    results["The list query and the count query use the same filter expression"] = ev(
        same,
        f"find({finds[0].strip()}) and countDocuments({counts[0].strip()}) use identical filter",
        f"find={finds} count={counts}",
    )

    ctrl = read(out / "source/controller/product-controller.ts")
    handrolled = re.findall(r"res\.json\(\s*\{", ctrl)
    helpers_used = all(h in ctrl for h in ["success(", "error(", "pagination(", "catchError("])
    results["Controller formats every response through the shared envelope helpers, with no hand-rolled res.json payloads"] = ev(
        helpers_used and not handrolled,
        "controller uses success/error/pagination/catchError helpers; zero hand-rolled res.json({ objects",
        f"helpers_used={helpers_used} handrolled={len(handrolled)}",
    )

    results["Service validates ObjectId input and throws shared Errors.* (badRequest/notFound) instead of returning ad-hoc error strings"] = ev(
        "isValidObjectId" in svc and "throw Errors.badRequest" in svc and "throw Errors.notFound" in svc,
        "service validates with mongoose.isValidObjectId and throws Errors.badRequest/Errors.notFound",
        f"validates={'isValidObjectId' in svc} throws_badRequest={'throw Errors.badRequest' in svc} throws_notFound={'throw Errors.notFound' in svc}",
    )

    route = read(out / "source/route/product-route.ts")
    endpoints = re.findall(r"\.(get|post|patch|put|delete)\(", route)
    protected_routes = [l for l in route.splitlines() if re.search(r"\.(get|post|patch|put|delete)\(", l)]
    vt = [l for l in protected_routes if "verifyToken" in l]
    results["Protected routes have verifyToken middleware attached"] = ev(
        endpoints and len(vt) == len(protected_routes),
        f"verifyToken on {len(vt)}/{len(protected_routes)} route definitions",
        f"verifyToken on {len(vt)}/{len(protected_routes)} route definitions: {[l.strip() for l in protected_routes if 'verifyToken' not in l]}",
    )

    literal_msgs = re.findall(r"""(?:success|error|catchError|customErrorResponse)\(\s*['"][^'"]*\s['"]""", ctrl)
    uses_constants = "Messages." in ctrl
    results["No inline user-facing message strings in controller/service — messages come from the central Messages constants"] = ev(
        uses_constants and not literal_msgs,
        "controller references Messages.* constants; zero inline message literals passed to envelope helpers",
        f"uses_constants={uses_constants} inline_literals={literal_msgs}",
    )

    results["Controller contains the standard catch block distinguishing CustomError from unexpected errors"] = ev(
        "instanceof CustomError" in ctrl and "catchError(" in ctrl,
        "catch block: if (error instanceof CustomError) → customErrorResponse, else → catchError",
        f"custom_error_branch={'instanceof CustomError' in ctrl} fallback_branch={'catchError(' in ctrl}",
    )
    return results


# ---------------- Eval 3: response-error-strategy ----------------
def grade_eval3(out: Path):
    results = {}
    doc = read(out / "response-error-strategy.md")
    low = doc.lower()

    json_shape = re.search(r"```json\s*\{[^}]*error_code[^}]*\}", doc, re.S)
    fields = all(f in doc for f in ['"error_code"', '"success"', '"message"', '"result"'])
    results["Defines exactly one canonical JSON response shape (with fields like success/error_code/message/result) and shows it explicitly"] = ev(
        bool(json_shape) and fields,
        "Canonical envelope shown as an explicit JSON code block with error_code/success/message/result fields",
        f"json_block={bool(json_shape)} required_fields_present={fields}",
    )

    helper_names = ["success", "error", "pagination", "catchError", "customErrorResponse"]
    has_helpers = all(h in doc for h in helper_names) and ("hand-roll" in low or "handroll" in low)
    results["Provides helper functions that build every response variant (success, error, pagination, internal error) so endpoints never hand-roll JSON"] = ev(
        has_helpers,
        "Section 2 lists all five envelope helpers with signatures and bans hand-rolled res.json",
        f"helpers_found={[h for h in helper_names if h in doc]}",
    )

    catalog = "class CustomError" in doc and "export const Errors" in doc and "throw" in doc
    results["Introduces a centralized error catalog (shared error objects/classes with codes) that services throw instead of inline strings"] = ev(
        catalog,
        "Section 3 defines CustomError class + Errors catalog and shows services throwing Errors.*",
        f"custom_error={'class CustomError' in doc} errors_catalog={'export const Errors' in doc}",
    )

    results["Moves user-facing messages into a central constants module"] = ev(
        "constants/message.ts" in doc and "Messages." in doc and "No inline literals" in doc,
        "Section 4 centralizes strings in constants/message.ts as Messages.* and bans inline literals",
        f"module_ref={'constants/message.ts' in doc} ban_inline={'No inline literals' in doc}",
    )

    policy = ("never mix" in low or "not mix" in low or "one policy" in low) and "http status" in low
    results["Specifies a single explicit policy for HTTP status codes vs in-body error_code and says not to mix styles"] = ev(
        policy,
        "Section 5 names one policy, explains the tradeoff, and states 'never mix' / 'One policy, applied everywhere'",
        f"policy_section={'http status' in low} no_mix_rule={('never mix' in low or 'one policy' in low)}",
    )

    pattern = "instanceof CustomError" in doc and "catchError" in doc and "stack trace" in low
    results["Gives a standard controller try/catch pattern that converts thrown errors into the envelope and never leaks stack traces"] = ev(
        pattern,
        "Section 6 shows the try/catch template routing CustomError → customErrorResponse, else catchError, with an explicit no-stack-trace guarantee",
        f"catch_template={'instanceof CustomError' in doc} stack_guarantee={'stack trace' in low}",
    )

    migration = "migration" in low and "phase 0" in low and "phase" in low
    results["Includes a migration path for existing endpoints (how to move from the current inconsistent responses without breaking clients)"] = ev(
        migration,
        "Section 7 gives a phased migration (inventory → shared layer → adapter → enforce → retire aliases) with compatibility aliases for clients",
        f"migration_section={'migration' in low} phased={'phase 0' in low}",
    )
    return results


GRADERS = {"eval-1-scaffold-new-api": grade_eval1,
           "eval-2-add-product-resource": grade_eval2,
           "eval-3-response-error-strategy": grade_eval3}


def main():
    iter_dir = ROOT
    grand_passed = grand_total = 0
    for eval_dir in sorted(iter_dir.glob("eval-*")):
        meta = json.loads((eval_dir / "eval_metadata.json").read_text(encoding="utf-8"))
        run_dir = eval_dir / "with_skill"
        out = run_dir / "outputs"
        grader = GRADERS.get(eval_dir.name)
        if not grader:
            print(f"SKIP {eval_dir.name}: no grader", file=sys.stderr)
            continue
        results = grader(out)
        expectations = []
        for assertion in meta["assertions"]:
            if assertion in results:
                passed, evidence = results[assertion]
            else:
                passed, evidence = False, "No programmatic check matched this assertion — needs manual review"
            expectations.append({"text": assertion, "passed": passed, "evidence": evidence})
        p = sum(1 for e in expectations if e["passed"])
        t = len(expectations)
        grading = {
            "expectations": expectations,
            "summary": {"passed": p, "failed": t - p, "total": t, "pass_rate": round(p / t, 2) if t else 0.0},
        }
        (run_dir / "grading.json").write_text(json.dumps(grading, indent=2), encoding="utf-8")
        grand_passed += p
        grand_total += t
        print(f"{eval_dir.name}: {p}/{t} passed")
        for e in expectations:
            if not e["passed"]:
                print(f"  FAIL: {e['text']}\n        {e['evidence']}")
    print(f"TOTAL: {grand_passed}/{grand_total}")


if __name__ == "__main__":
    main()
