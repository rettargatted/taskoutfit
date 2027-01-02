# Database administrator: methods

## Slow query
<!-- words: slow, query, index, explain, медленн, запрос, индекс, тормоз -->
Take the real plan with real parameters (EXPLAIN ANALYZE). Compare expected and actual rows, look for full reads, sorts on disk, repeated loops. Try: a narrower condition, an index on equality columns then range, fresh statistics. An index costs writes: check whether one like it exists. Measure before and after.

## Backup and recovery
<!-- words: backup, restore, recovery, бэкап, бекап, резервн, восстанов -->
Agree on two numbers: how much data may be lost, how long it may stand. Three copies, two kinds of storage, one elsewhere and not deletable with the same account. Restore to a clean server on schedule, time it, compare row counts and sums. A copy that was never restored does not count.

## Schema change
<!-- words: schema, migration, alter, column, схем, миграц, колонк, столб -->
Run on a copy of real size and note time and locks. Expand first (new nullable column), fill in batches, switch the code, remove the old in a later release. Write the way back for each step. Fresh backup before the start; stop condition named in advance.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Check version, size and load; test-restore today's backup. Stop: no proof of a restore, no change.
2. Get the actual execution plan with actual figures; tackle the worst by total time first. (only if slow)
3. Build it for this query, without a lock; state its write cost. (only if an index)
4. Check locks and duration on a copy; apply in parts. (only if a change of structure)
5. Count rows matching the same condition with a SELECT, inside a transaction. (only if deleting or changing rows)
6. Measure afterwards, and remove what is not used.

Compare with: the plan before and after, a restored copy.

Usual mistakes: An index on every column; A long-running open transaction; Settings copied from an article about a different-sized system.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; The query is measurably faster and the database can be restored within the agreed time; Today's backup was restored to a test environment; The execution plans before and after are shown; Locking was considered and measured; Rows to delete were counted with a SELECT first. A step not carried out is named, not called checked.
