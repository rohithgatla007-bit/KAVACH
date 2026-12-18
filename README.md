# KAVACH · FortiGate policy review

An offline IPv4 policy review prototype by Rohith Gatla, built with AI assistance.

KAVACH reads a sanitized FortiGate configuration in your browser. It highlights rules worth reviewing, shows the source and destination addresses and ports, and exports the selected results to Excel. It does not connect to a firewall or modify policies.

## Try the three-rule lab

1. Download this repository as a ZIP and extract it. Open **KAVACH-0.7.html** locally in Edge or Chrome.
2. Select **Import FortiGate file** and choose `samples/KAVACH-Merge.conf`.
3. Choose **Import hits CSV** and load `samples/KAVACH-Hits.csv`.
4. Select **All policies** and then **Export Excel**.

| Policy | Destination | Hits | What to check |
|---|---|---:|---|
| 101 | TCP 443 | 341 | Possible consolidation with 102 |
| 102 | TCP 8443 | 0 | Confirm counter history and whether the service is still needed |
| 103 | TCP 22 | Unknown | No counter was provided |

A missing counter stays unknown. Zero hits alone do not establish that a policy is unused. Check the observation period and resets before considering removal. Optional activity files use the columns `vdom,id,hits,last_used` with an ISO date or ? for an unknown date.

## How to interpret findings

- The pie chart counts each policy once in the selected VDOM. Search filters the list without changing the chart denominator.
- The parser checks ordered rules for individual earlier matches, broad permissions, conflicting actions and incomplete references. It handles a subset of FortiOS IPv4 configuration syntax.
- Merge suggestions cover eligible adjacent allow rules with matching settings and disjoint destination services. Review ownership, effective behavior, logging and separate counter requirements before acting.
- Missing schedules remain incomplete. FQDNs are compared by name. No live enforcement, route or NAT simulation is performed. No primary finding does not establish safety.

## Validation

Run `node review.cjs` and `node merge.cjs` from the extracted directory with Node.js 22 or newer. These tests use a simulated DOM. The 10,000-rule stress sample repeats synthetic patterns across 20 VDOMs. It checks scale, not production compatibility.

An earlier parser check on 11 public examples found one fully analyzed input, eight incomplete inputs with missing schedules and two invalid command sequences. Real device compatibility is unverified. Treat the application as a review aid and check findings with the policy owner.

## Privacy

All included examples are synthetic and for offline testing only. Never restore them to a device. Only import authorized, sanitized files. Reports may contain sensitive policy details. Keep real configurations, audit exports and credentials out of public issues and commits.

Independent project. No Fortinet affiliation.
