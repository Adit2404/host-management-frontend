import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Chip,
  IconButton,
  Collapse,
  Alert,
  CircularProgress,
  Stack,
  Card,
  CardContent,
} from "@mui/material";
import {
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Search as SearchIcon,
  Clear as ClearIcon,
  Visibility as VisibilityIcon,
} from "@mui/icons-material";
import { useHostContext } from "../context/HostContext";
import { HostGroup } from "../types";

const HostListView: React.FC = () => {
  const navigate = useNavigate();
  const {
    hostGroups,
    loading,
    error,
    searchQuery,
    fetchHostGroups,
    setSearchQuery,
  } = useHostContext();
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());
  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    fetchHostGroups(searchQuery);
  }, [searchQuery, fetchHostGroups]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
  };

  const toggleExpand = (groupId: string) => {
    setExpandedGroups((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(groupId)) {
        newSet.delete(groupId);
      } else {
        newSet.add(groupId);
      }
      return newSet;
    });
  };

  const handleGroupClick = (group: HostGroup) => {
    navigate(`/hosts/${group.groupId}`, { state: { group } });
  };

  if (loading && hostGroups.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, textAlign: "center" }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading host records...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, textAlign: "center" }}>
        <Typography variant="h3" component="h1" gutterBottom color="primary">
          Host Management System
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Manage and consolidate network host records
        </Typography>
      </Box>

      {/* Search Section */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <form onSubmit={handleSearch}>
          <Stack direction="row" spacing={1}>
            <TextField
              fullWidth
              placeholder="Search hosts by IP, name, role, protocol, or OS..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              size="small"
            />
            <Button
              type="submit"
              variant="contained"
              startIcon={<SearchIcon />}
              sx={{ minWidth: 120 }}
            >
              Search
            </Button>
            {searchQuery && (
              <Button
                variant="outlined"
                startIcon={<ClearIcon />}
                onClick={() => {
                  setLocalSearch("");
                  setSearchQuery("");
                }}
              >
                Clear
              </Button>
            )}
          </Stack>
        </form>
      </Paper>

      {/* Error Message */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Statistics */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={4} justifyContent="center">
            <Box textAlign="center">
              <Typography variant="h4" color="primary">
                {hostGroups.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Groups
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" color="warning.main">
                {hostGroups.filter((g) => !g.consolidated).length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Non-Consolidated
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" color="success.main">
                {hostGroups.filter((g) => g.consolidated).length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Consolidated
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      {/* Host Groups Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "grey.100" }}>
              <TableCell width={50}></TableCell>
              <TableCell>Status</TableCell>
              <TableCell>IP Address</TableCell>
              <TableCell>Names</TableCell>
              <TableCell align="center">Records</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {hostGroups.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">
                    {searchQuery
                      ? "No hosts found matching your search"
                      : "No host records available"}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              hostGroups.map((group) => (
                <React.Fragment key={group.groupId}>
                  <TableRow
                    hover
                    sx={{
                      borderLeft: group.consolidated
                        ? "4px solid"
                        : "4px solid",
                      borderLeftColor: group.consolidated
                        ? "success.main"
                        : "warning.main",
                    }}
                  >
                    <TableCell>
                      {group.totalRecords > 1 && (
                        <IconButton
                          size="small"
                          onClick={() => toggleExpand(group.groupId)}
                        >
                          {expandedGroups.has(group.groupId) ? (
                            <ExpandLessIcon />
                          ) : (
                            <ExpandMoreIcon />
                          )}
                        </IconButton>
                      )}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={group.consolidated ? "Consolidated" : "Pending"}
                        color={group.consolidated ? "success" : "warning"}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontFamily="monospace">
                        {group.primaryHost.ip_address || "N/A"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {group.primaryHost.names.length > 0 ? (
                        <Box>
                          {group.primaryHost.names
                            .slice(0, 2)
                            .map((name, idx) => (
                              <Chip
                                key={idx}
                                label={name}
                                size="small"
                                variant="outlined"
                                sx={{ mr: 0.5, mb: 0.5 }}
                              />
                            ))}
                          {group.primaryHost.names.length > 2 && (
                            <Chip
                              label={`+${group.primaryHost.names.length - 2}`}
                              size="small"
                              color="primary"
                              sx={{ mb: 0.5 }}
                            />
                          )}
                        </Box>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          No names
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell align="center">
                      {group.totalRecords > 1 && (
                        <Chip
                          label={`${group.totalRecords} records`}
                          color="primary"
                          size="small"
                        />
                      )}
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        variant="contained"
                        size="small"
                        startIcon={<VisibilityIcon />}
                        onClick={() => handleGroupClick(group)}
                      >
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>

                  {/* Expanded Rows */}
                  {expandedGroups.has(group.groupId) &&
                    group.totalRecords > 1 && (
                      <TableRow>
                        <TableCell
                          colSpan={6}
                          sx={{ bgcolor: "grey.50", py: 0 }}
                        >
                          <Collapse in={expandedGroups.has(group.groupId)}>
                            <Box sx={{ py: 2, pl: 8 }}>
                              {group.similarHosts
                                .slice(1)
                                .map((host, index) => (
                                  <Box
                                    key={`${group.groupId}-${index}`}
                                    sx={{
                                      mb: 1,
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 2,
                                    }}
                                  >
                                    <Typography
                                      variant="body2"
                                      fontFamily="monospace"
                                      sx={{ minWidth: 150 }}
                                    >
                                      {host.ip_address || "N/A"}
                                    </Typography>
                                    <Box>
                                      {host.names.length > 0 ? (
                                        host.names.map((name, idx) => (
                                          <Chip
                                            key={idx}
                                            label={name}
                                            size="small"
                                            variant="outlined"
                                            sx={{ mr: 0.5 }}
                                          />
                                        ))
                                      ) : (
                                        <Typography
                                          variant="body2"
                                          color="text.secondary"
                                        >
                                          No names
                                        </Typography>
                                      )}
                                    </Box>
                                  </Box>
                                ))}
                            </Box>
                          </Collapse>
                        </TableCell>
                      </TableRow>
                    )}
                </React.Fragment>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default HostListView;
