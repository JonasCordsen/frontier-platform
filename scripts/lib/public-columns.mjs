// Columns allowed in the public repo. Everything else in the full tracker
// (effort, Microsoft contacts, confidentiality notes, paid flag, ...) stays private.
// tests/Privacy.Tests.ps1 enforces this list.
export const PUBLIC_COLUMNS = [
  'ActivityID',
  'Title',
  'ActivityType',
  'Role',
  'StartDate',
  'EndDate',
  'PrimaryTechArea',
  'AdditionalTechAreas',
  'TargetAudience',
  'Description',
  'PublicURL',
  'Venue',
  'RecordingSlidesURL',
];

export const ELIGIBLE_STATUSES = ['Delivered', 'Logged'];
