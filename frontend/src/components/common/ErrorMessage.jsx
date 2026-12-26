import { Alert, AlertTitle, Button } from '@mui/material';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';

function ErrorMessage({
  title = 'Something went wrong',
  message = 'Unable to load data right now.',
  onRetry,
}) {
  return (
    <Alert
      severity="error"
      variant="outlined"
      sx={{
        borderRadius: 3,
        bgcolor: 'rgba(244, 63, 94, 0.08)',
        borderColor: 'rgba(244, 63, 94, 0.35)',
        alignItems: 'center',
      }}
      action={
        onRetry ? (
          <Button
            color="error"
            size="small"
            startIcon={<RefreshRoundedIcon />}
            onClick={onRetry}
          >
            Retry
          </Button>
        ) : null
      }
    >
      <AlertTitle sx={{ fontWeight: 700, mb: 0.25 }}>{title}</AlertTitle>
      {message}
    </Alert>
  );
}

export default ErrorMessage;
