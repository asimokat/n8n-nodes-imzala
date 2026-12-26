# Changelog

## 1.1.0

First release on npm.

- 26 operations in 11 resources, up from 8. New: read decisions and law articles, verify a citation or a quote, follow citations, search the
  Constitutional Court and the European Court of Human Rights, run 19 calculators, and start research reports.
- Fixed: the "labor" choice of the deadline calculator was not known to the server and was calculated as an ordinary civil case, so the last day could be up
  to five weeks too late for cases heard during the judicial recess. The node now asks whether the case is heard during the recess.
- Fixed: price indexes, exchange rates and interest rates returned nothing with the default settings. Each kind of data now offers its valid codes.
- Changed: all texts are in English and every field has a description and an example.
- Changed: errors show the reason given by imzala.net instead of a general status text.
- Changed: the credential test no longer uses quota.
- Changed: releases are built and published by GitHub Actions with npm provenance.

## 1.0.0

First version on GitHub.
