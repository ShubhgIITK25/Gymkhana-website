# IIT Kanpur Students' Senate — archive collection (private working dataset)

Collected 29 December 2026 from student-wide Senate emails in the authorized IITK webmail account and linked Google Drive folders/Docs. The original website was not modified.

## Contents
- IITK_Senate_Archive.json — grouped meetings, records, status labels, related record, source index, coverage gaps.
- IITK_Senate_Records.csv — flattened searchable records (agenda, minutes, notice, resolution).
- meetings.csv — normalized meetings and announcement-versus-actual start times.
- documents/ — 13 original attachments or Google Docs exports. Draft status is preserved; exported copies may not reflect later edits.
- supporting_document_inventory_INTERNAL.csv — 222 observed entries across 24 shared folder listings; internal audit only; individual files were not all inspected.
- email_source_index_INTERNAL.csv — 79 relevant messages indexed; no private mailbox links or personal contact details.

## Counts
{
  "meetings": 31,
  "byAcademicYear": {
    "2026-27": 5,
    "2025-26": 11,
    "2024-25": 15
  },
  "records": 80,
  "recordsByType": {
    "Notice": 30,
    "Agenda": 30,
    "Minutes": 19,
    "Resolution": 1
  },
  "localPDFs": 13,
  "sourceEmailsReviewed": 79,
  "senateSearchResultsScreened": 519,
  "supportingFoldersReviewed": 24,
  "supportingFolderItemsObserved": 222
}

## Implementation
Filter records by type, academicYear, and title/agenda text. Group them by meetingId. Display the corresponding meetingDate and document publishedDate separately. Notice history is represented by source IDs. Agenda rows generally link to the supporting-document folder; render agendaItems as text instead of labeling the folder an agenda PDF.
Use localFile only after vetting/uploading the corresponding PDF to a stable controlled public path. URLs may be available even when localFile is null. A minutes entry can have several versions, including a draft and later folder copy; compare these before choosing an official release. No future meeting announcement was found during the search, but verify the live official announcement before publishing.

## Limitations and review
Every record requires publication review. The student-wide mailing list and shared folders are not by themselves permission for unrestricted republication. Check privacy, approval status, institutional permissions and accessibility. No independent official standalone resolution PDF was located; one recorded resolution is summarized from a draft minutes document and requires verification. Do not claim that agenda proposals were passed. Dates are either documented in minutes or announced, as marked.
2024–25 first and second special meetings are mentioned but no independent notices or dates were retrieved. Other missing minutes remain absent, not fabricated. The 2025–26 first regular PDF contains an internal title/body mismatch and the second special draft differs in attendance counts from a later folder copy. Consult the official approved copies. The 2026-27 third regular meeting was rescheduled; later messages establish 9 Nov rather than the conflicting prior day/date.

## Individual links update (schema 1.1)
The document catalog has 266 entries, 263 with online URLs. The new IITK_Senate_Document_Links.csv provides a one-entry-per-document catalog. All 222 listed folder items now have direct links generated from the actual observed Google Drive IDs (individual access not guaranteed unless marked viewer_opened). Exact email links and all document associations are preserved. Attachment-only records have a relative local file path, not a fabricated public URL. A document listed under one meeting may itself be minutes of an earlier meeting; both associations are preserved. The nested folder is indexed as a link, but its contents were not enumerated.
