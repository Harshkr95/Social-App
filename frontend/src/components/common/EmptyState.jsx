import { Box, Button, Paper, Typography } from '@mui/material';

function EmptyState({ icon, title, description, actionLabel, onAction }) {
  return (
    <Paper
      sx={{
        p: 4,
        textAlign: 'center',
        borderRadius: 3,
      }}
    >
      {icon && (
        <Box sx={{ mb: 1.5, color: 'text.secondary', opacity: 0.7 }}>{icon}</Box>
      )}
      <Typography variant="subtitle1" gutterBottom>
        {title}
      </Typography>
      {description && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ maxWidth: 360, mx: 'auto', mb: actionLabel ? 2.5 : 0 }}
        >
          {description}
        </Typography>
      )}
      {actionLabel && onAction && (
        <Button variant="contained" onClick={onAction} size="small">
          {actionLabel}
        </Button>
      )}
    </Paper>
  );
}

export default EmptyState;
