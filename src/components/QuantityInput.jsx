import { TextField, Typography, Stack } from "@mui/material";

export default function QuantityInput({ value, onChange, lotSize }) {
  const handleChange = (e) => {
    let input = Number(e.target.value);
    if (isNaN(input) || input <= 0) {
      onChange("");
      return;
    }
    onChange(input);
  };

  const handleBlur = () => {
    let input = Number(value);
    if (isNaN(input) || input < lotSize) input = lotSize;
    else input = Math.round(input / lotSize) * lotSize;
    onChange(input);
  };

  return (
    <Stack>
      <TextField
        type="number"
        label="Quantity"
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        inputProps={{ min: lotSize, step: lotSize }}
      />
      <Typography variant="caption">Lot Size = {lotSize}</Typography>
    </Stack>
  );
}