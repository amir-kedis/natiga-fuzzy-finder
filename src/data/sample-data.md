# Sample Data for Testing

This directory is where you can place your XLSX files for processing. The application supports:

## File Formats

- `.xlsx` (Excel 2007+)
- `.xls` (Excel 97-2003)

## Expected Data Structure

The application will automatically map these common field variations:

### Primary Fields

- **Name**: `name`, `full_name`, `fullname`, `employee_name`, `person_name`, `first_name`
- **Email**: `email`, `email_address`, `e_mail`, `mail`
- **Phone**: `phone`, `phone_number`, `mobile`, `telephone`, `contact`
- **Department**: `department`, `dept`, `division`, `team`
- **Position**: `position`, `job_title`, `title`, `role`, `designation`

### Sample Excel Structure

Create an Excel file with headers like:

| Name        | Email            | Phone       | Department  | Position             |
| ----------- | ---------------- | ----------- | ----------- | -------------------- |
| John Doe    | john@example.com | +1234567890 | Engineering | Software Engineer    |
| Jane Smith  | jane@example.com | +0987654321 | Marketing   | Marketing Manager    |
| Bob Johnson | bob@example.com  | +1122334455 | Sales       | Sales Representative |

### Additional Fields

The application will also capture any additional columns in your Excel file, making them searchable as well.

## File Size Limits

- Maximum file size: 30MB
- Recommended: Keep files under 15MB for optimal performance

## Data Processing

When you upload a file:

1. The system validates the Excel format
2. Processes all sheets (currently uses the first sheet)
3. Maps field variations to standard fields
4. Validates data using Zod schemas
5. Stores processed data in memory cache
6. Initializes the fuzzy search index

## Performance Notes

- First upload may take a few seconds for large files
- Subsequent searches are cached and return instantly
- The system can handle thousands of records efficiently
