import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Typography,
  TextField,
  Divider,
  IconButton,
  Chip,
  SxProps,
  Theme,
  Tooltip,
  Popper,
  ClickAwayListener,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import FilterListIcon from "@mui/icons-material/FilterList";

export interface FilterOption {
  id: number | string;
  title: string;
}

export interface FilterConfig {
  key: string;
  label: string;
  options: FilterOption[];
}

interface CustomFilterProps {
  filters: FilterConfig[];
  selectedFilters: Record<string, (number | string)[]>;
  onFilterChange: (filterKey: string, selectedIds: (number | string)[]) => void;
  sx?: SxProps<Theme>;
}

const CustomCombinedFilter: React.FC<CustomFilterProps> = ({
  filters,
  selectedFilters,
  onFilterChange,
  sx,
}) => {
  const [open, setOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState(filters[0]?.key);
  const [searchTerm, setSearchTerm] = useState("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const activeFilterConfig = filters.find(
    (filter) => filter.key === activeFilter,
  );
  const filteredOptions =
    activeFilterConfig?.options?.filter((option) =>
      option?.title?.toLowerCase().includes(searchTerm.toLowerCase()),
    ) || [];

  const handleOptionToggle = (optionId: number | string, checked: boolean) => {
    const current = selectedFilters[activeFilter!] || [];
    const newSelected = checked
      ? [...current, optionId]
      : current.filter((id) => id !== optionId);
    onFilterChange(activeFilter!, newSelected);
  };

  const handleClearAll = () => {
    filters.forEach((filter) => {
      onFilterChange(filter.key, []);
    });
  };

  const totalSelected = Object.values(selectedFilters).flat().length;

  const handleClearCurrentFilter = () => {
    onFilterChange(activeFilter!, []);
  };

  const currentFilterSelected = selectedFilters[activeFilter!]?.length || 0;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    setOpen(!open);
  };

  const handleClose = () => {
    setOpen(false);
    setSearchTerm("");
  };

  return (
    <Box sx={{ position: "relative", display: "inline-block", ...sx }}>
      <Button
        startIcon={<FilterListIcon />}
        onClick={handleClick}
        variant="outlined"
        size="small"
        sx={{
          textTransform: "none",
          minWidth: "90px",
          height: "35px",
          backgroundColor: "white",
          border: "1px solid #e0e0e0",
          "&:hover": {
            border: "1px solid #e0e0e0",
          },
        }}
      >
        Filter
        {totalSelected > 0 && (
          <Chip
            label={totalSelected}
            size="small"
            color="primary"
            sx={{ ml: 0.5, height: 18, fontSize: "0.7rem" }}
          />
        )}
      </Button>
      <Popper
        open={open}
        anchorEl={anchorEl}
        placement="bottom-start"
        style={{ zIndex: 9999 }}
      >
        <ClickAwayListener onClickAway={handleClose}>
          <Box
            sx={{
              position: "absolute",
              top: "100%",
              left: 0,
              zIndex: 9999,
              backgroundColor: "white",
              border: "1px solid #ccc",
              borderRadius: "4px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
              width: "320px",
              height: "280px",
              display: "flex",
              mt: 0.5,
            }}
          >
            <Box
              sx={{
                width: "100px",
                borderRight: "1px solid #eee",
                bgcolor: "#f5f5f5",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                sx={{ p: 0.75, fontWeight: "bold", fontSize: "12px" }}
              >
                Filters
              </Typography>
              <Box sx={{ flex: 1, overflow: "auto" }}>
                {filters.map((filter) => (
                  <Button
                    key={filter.key}
                    fullWidth
                    onClick={() => {
                      setActiveFilter(filter.key);
                      setSearchTerm("");
                    }}
                    sx={{
                      justifyContent: "flex-start",
                      px: 0.75,
                      py: 0.4,
                      textTransform: "none",
                      fontSize: "12px",
                      minHeight: "28px",
                      bgcolor:
                        activeFilter === filter.key ? "white" : "transparent",
                      borderRadius: 0,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        width: "100%",
                      }}
                    >
                      <Typography sx={{ fontSize: "12px" }} noWrap>
                        {filter.label}
                      </Typography>
                      {selectedFilters[filter.key]?.length > 0 && (
                        <Chip
                          label={selectedFilters[filter.key].length}
                          size="small"
                          sx={{
                            ml: 0.3,
                            height: 16,
                            minWidth: 16,
                            fontSize: "0.6rem",
                          }}
                        />
                      )}
                    </Box>
                  </Button>
                ))}
              </Box>
              <Divider />
              <Button
                onClick={handleClearAll}
                sx={{
                  textTransform: "none",
                  fontSize: "12px",
                  justifyContent: "flex-start",
                  px: 0.75,
                  py: 0.4,
                  minHeight: "28px",
                }}
              >
                Clear all
              </Button>
            </Box>

            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <Box
                sx={{
                  p: 0.75,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid #eee",
                }}
              >
                <Typography sx={{ fontWeight: "bold", fontSize: "12px" }}>
                  {activeFilterConfig?.label}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => setOpen(false)}
                  sx={{ padding: "2px" }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>

              <Box sx={{ p: 0.75, borderBottom: "1px solid #eee" }}>
                <TextField
                  size="small"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  sx={{
                    "& .MuiInputBase-root": {
                      height: "28px",
                      fontSize: "12px",
                    },
                  }}
                />
              </Box>

              <Box sx={{ flex: 1, overflow: "auto", p: 0.75 }}>
                {filteredOptions.map((option) => (
                  <Box
                    key={option.id}
                    sx={{ display: "flex", alignItems: "center", mb: 0.3 }}
                  >
                    <Checkbox
                      size="small"
                      sx={{ padding: "3px", flexShrink: 0 }}
                      checked={
                        selectedFilters[activeFilter!]?.includes(option.id) ||
                        false
                      }
                      onChange={(e) =>
                        handleOptionToggle(option.id, e.target.checked)
                      }
                    />
                    {option.title.length > 25 ? (
                      <Tooltip title={option.title} arrow placement="top-start">
                        <Typography
                          sx={{
                            overflow: "hidden",
                            fontSize: "12px",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            lineHeight: 1.2,
                            flex: 1,
                          }}
                        >
                          {option.title.substring(0, 25)}...
                        </Typography>
                      </Tooltip>
                    ) : (
                      <Typography
                        sx={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          fontSize: "12px",
                          whiteSpace: "nowrap",
                          lineHeight: 1.2,
                          flex: 1,
                        }}
                      >
                        {option.title}
                      </Typography>
                    )}
                  </Box>
                ))}
              </Box>

              <Box
                sx={{
                  p: 0,
                  borderTop: "1px solid #eee",
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                <Button
                  size="small"
                  onClick={handleClearCurrentFilter}
                  disabled={currentFilterSelected === 0}
                  sx={{
                    textTransform: "none",
                    fontSize: "12px",
                    minWidth: "auto",
                    padding: "2px 8px",
                  }}
                >
                  Clear
                </Button>
              </Box>
            </Box>
          </Box>
        </ClickAwayListener>
      </Popper>
    </Box>
  );
};

export default CustomCombinedFilter;
