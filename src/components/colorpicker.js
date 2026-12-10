import React, { useState } from "react";
import { Box, TextField, IconButton, Button, Stack, Typography } from "@mui/material";
import { Add, Delete } from "@mui/icons-material";

function MultiColorPicker() {
  const [colors, setColors] = useState(["#2CA074"]);

  const handleColorChange = (index, newColor) => {
    const updated = [...colors];
    updated[index] = newColor;
    setColors(updated);
  };
  const handleAddColor = () => {
    if (colors.length < 4) setColors([...colors, "#2CA074"]);
  };
  const handleRemoveColor = (index) => {
    const updated = colors.filter((_, i) => i !== index);
    setColors(updated);
  };

  return (
    <Box>
      <Typography variant="p" gutterBottom>
        Select Product Colors
      </Typography>
      <Stack spacing={4} direction="row" mt={2} flexWrap={"wrap"}>
        <Stack spacing={3} direction="row" pl={2}>
          {colors.map((color, index) => (
            <Box key={index} display="flex" alignItems="center" style={{ position: "relative" }}>
              <input
                type="color"
                value={color}
                onChange={(e) => handleColorChange(index, e.target.value)}
                style={{
                  border: "-1px solid transparent",
                  borderRadius: "50%",
                  width: "36px",
                  height: "36px",
                  borderColor: "transparent",
                  background: "none",
                }}
              />
              {colors.length > 1 && (
                <IconButton
                  onClick={() => handleRemoveColor(index)}
                  style={{ padding: "0px", position: "absolute", right: "-9px", top: "-9px" }}
                >
                  <Delete sx={{ fontSize: 18 }} />
                </IconButton>
              )}

              {/* <TextField
                label={`Color ${index + 1}`}
                value={color}
                onChange={(e) => handleColorChange(index, e.target.value)}
                inputProps={{ maxLength: 7 }}
                variant="outlined"
                sx={{ width: "150px" }}
              /> */}
            </Box>
          ))}
          <input
            type="hidden"
            name="colorOption"
            value={colors.map((color, index) => color)}
            // onChange={(e) => handleColorChange(index, e.target.value)}
          />
        </Stack>
        <Button variant="outlined" onClick={handleAddColor} startIcon={<Add />}>
          Add Color
        </Button>
      </Stack>
    </Box>
  );
}

export default MultiColorPicker;
