# Task 43 — Chapter 18: Cloud Computing

**Branch:** `feature/43-chapter-18-cloud-computing`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `42-chapter-17-cyber-security` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/18-cloud-computing/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** service model responsibility stack (IaaS, PaaS, SaaS); hypervisor types
**Worked example types:** model selection and comparison scenarios
**Accuracy rules:** Verify AWS service names and features against AWS documentation.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (18.1 to 18.3)

### 18.1 Cloud Computing
File: `18-1-cloud-computing.tsx`
* **NIST Cloud Characteristics:** On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, and Measured service.
* **Service Models:** IaaS (Infrastructure), PaaS (Platform), and SaaS (Software) — Shared Responsibility Model and examples.
* **Deployment Models:** Public Cloud, Private Cloud, Hybrid Cloud, and Community Cloud.

### 18.2 Virtualization
File: `18-2-virtualization.tsx`
* **Virtualization Technologies:** Type-1 Hypervisor (Bare-Metal: VMware ESXi, Microsoft Hyper-V, KVM) vs. Type-2 Hypervisor (Hosted: VirtualBox, VMware Workstation); Virtual Machines vs. Containers (Docker, Kubernetes orchestration).

### 18.3 AWS
File: `18-3-aws.tsx`
* **Core AWS Cloud Services:** Compute (**EC2**, AWS Lambda), Storage (**S3**, EBS), Database (**RDS**, DynamoDB), Networking (**VPC**, Route 53, CloudFront), and Security (**IAM**).

## Commit plan (minimum)
1. `feat(ch18): add 18.1 cloud computing lesson`
2. `feat(ch18): add 18.2 virtualization lesson`
3. `feat(ch18): add 18.3 aws lesson`
4. `feat(ch18): add MCQ bank`
5. `feat(ch18): add written questions and rubrics`
6. `test(ch18): verify visualizer logic and register lessons`

## Done when
- [ ] All 3 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `44-chapter-19-information-security`
