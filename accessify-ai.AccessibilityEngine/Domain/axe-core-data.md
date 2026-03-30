Please refer to axe-core documentation: https://github.com/dequelabs/axe-core/blob/develop/doc/API.md#results-object

The entities in accessify-ai.AccessibilityEngine are built to be able to save the exact data that we will be recieving from axe-core when an axe-run is done. 

### Axe-core will return 4 arrays:
 1. ``Violations`` - Our main interest, we save most data from the violations array to display to the user
 2. ``Passes`` - Second interest, we save ONLY the amount of passes as an int in ScanResult
 3. ``Inapplicable`` - We will not use this data
 4. ``Incomplete`` - We will not use this data

### Data inside the arrays
Each array displayed above contain almost the same information. One object in one of the arrays contain one rule and a test for that rule, that either passed or failed (violation).

I wont information write all data here, please see axe-core documentation for full list.

It is important to keep in mind that each array is nested with more arrays. For instance:

``Violations => Nodes => any, all, none``

To collect all necessary data in the nested arrays, we will use Value Objects to store the data inside the nested arrays, and save a ``List<>`` in the Violations table containing the value object. This List property is stored as jsonb instead of json, utilizing the power of PostgreSQL.

More information about JSONB: https://www.geeksforgeeks.org/postgresql/what-is-jsonb-in-postgresql/