export function canPublishFieldRecord(record) {
  return record.public === true && record.approval === 'approved';
}
