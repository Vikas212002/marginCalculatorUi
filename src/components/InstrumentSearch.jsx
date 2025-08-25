import { useState, useEffect } from "react";
import { Autocomplete, TextField } from "@mui/material";

export default function InstrumentSearch({ onChange, excludeSymbols = [] }) {
  const [options, setOptions] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [selected, setSelected] = useState(null);

  // Fetch data once
  useEffect(() => {
    fetch("/data/mockInstruments.json")
      .then((res) => res.json())
      .then((data) => setOptions(data))
      .catch(() => setOptions([]));
  }, []);

  // Notify parent when selection changes
  useEffect(() => {
    if (selected) {
      onChange(selected);
    }
  }, [selected, onChange]);

  // Clear selection if it gets excluded
  useEffect(() => {
    if (selected && excludeSymbols.includes(selected.symbol)) {
      setSelected(null);
      setInputValue("");
    }
  }, [excludeSymbols, selected]);

  // Always filter by search + exclusion list
  const filteredOptions = options.filter(opt =>
    !excludeSymbols.includes(opt.symbol) && (
      opt.symbol.toLowerCase().startsWith(inputValue.toLowerCase()) ||
      (opt.name && opt.name.toLowerCase().startsWith(inputValue.toLowerCase()))
    )
  );

  return (
    <Autocomplete
      options={filteredOptions}
      getOptionLabel={(option) => option.symbol}
      value={selected}
      onChange={(e, value) => setSelected(value)}
      inputValue={inputValue}
      onInputChange={(e, value) => setInputValue(value)}
      renderInput={(params) => (
        <TextField {...params} label="Search" variant="outlined" />
      )}
      isOptionEqualToValue={(option, value) => option.symbol === value?.symbol}
    />
  );
}
