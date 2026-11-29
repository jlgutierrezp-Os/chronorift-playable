# CHRONO_RIFT_SELF_FINANCING_PATH_V1

- Status: candidate strategy; no funding mechanism activated
- Budget: USD 0 incremental spend for preparation
- Scope: project-level support through repository/community channels

## 1. Objective

Allow Chrono Rift to become sustainably self-financing when eligibility, rights, audience, and operational readiness make it viable, without making the local-first product dependent on donations, subscriptions, or a marketplace.

## 2. Preferred low-complexity path: GitHub Sponsors

GitHub Sponsors is the first candidate to evaluate because it can place funding information alongside the source repository without introducing a payment backend into the game runtime.

Eligibility and setup are not automatic. GitHub requires a sponsored developer/organization profile, qualifying open-source contributions and supported-region eligibility. Personal-account sponsorships currently have no GitHub fee; organization sponsorships may incur up to 6%. Personal setup requires bank and tax information, 2FA, and GitHub approval.

Official references:
- https://docs.github.com/en/sponsors/getting-started-with-github-sponsors/about-github-sponsors
- https://docs.github.com/en/sponsors/receiving-sponsorships-through-github-sponsors/setting-up-github-sponsors-for-your-personal-account
- https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/displaying-a-sponsor-button-in-your-repository

## 3. Current blockers

- The repository currently has no LICENSE or COPYING file on `main`. Public visibility alone does not grant reuse rights or make the repository open source.
- Ownership and contribution rights for existing assets, code, narrative, and future community contributions must be clarified.
- Sponsor profile eligibility, supported region, bank/tax requirements, and account state are not verified.
- No confirmed sponsorship profile/username has been supplied.
- No funding terms, rewards, use-of-funds policy, accounting, or public reporting policy has been approved.

Therefore, do not create `.github/FUNDING.yml`, enable sponsorships, promise benefits, or publish a funding link in this checkpoint.

## 4. Readiness gates

1. **Rights:** identify rights holders and third-party assets; choose and approve a license for the repository and define separate licensing for game content/resources.
2. **Eligibility:** human checks GitHub Sponsors availability and completes identity, bank, tax, 2FA, and platform approval directly with GitHub. Never send those details to an agent.
3. **Governance:** approve project purpose, funding target, use-of-funds policy, reporting cadence, refund/benefit terms if any, and conflict-of-interest policy.
4. **Funding configuration:** only after approval, add the confirmed sponsor identity to `.github/FUNDING.yml` on a dedicated branch and submit a PR.
5. **Transparency:** publish a simple periodic summary of funds received, platform fees, project expenses, and remaining balance, subject to applicable accounting/privacy requirements.
6. **Review:** periodically confirm platform terms, eligibility, fee structure, tax treatment, and continued fit.

## 5. Later self-financing channels

| Channel | Use case | Gate |
|---|---|---|
| GitHub Sponsors | Voluntary project support | Open-source rights, eligibility, profile and human approval |
| Grants / incubators | Research, accessibility, open-source tooling | Application review, obligations, IP and reporting |
| Paid packaged experiences | Sell completed, quality-reviewed games | Distribution rights, support, consumer law, tax, refund and privacy review |
| Creator marketplace | Share/sell reusable resources | Rights, moderation, provenance, security, compatibility, payout and dispute controls |
| Enterprise/custom work | Contracted tools or bespoke experiences | Contract, scope, support, ownership and capacity review |

Do not mix donations/sponsorships, gameplay currency, premium purchases, and creator earnings. These are separate financial and product concepts.

## 6. Non-goals and safeguards

- No in-game monetization or paid currency in this phase.
- No payment processing inside the game runtime.
- No automatic payout or creator marketplace.
- No paid promotion or advertising.
- No collection of bank, tax, identity, or payment credentials by agents.
- No use of project assets or community contributions beyond their approved license.
- Funding is not a reason to weaken offline functionality or prioritize coercive retention.

## 7. Decision request for a future checkpoint

The owner must approve the license strategy, funding identity, use-of-funds policy, and whether to publish a repository funding link. No approval is implied by this proposal.
