import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
  Chip,
  Checkbox,
  FormControlLabel,
  Alert,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Divider,
  Stack,
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  Merge as MergeIcon,
  CheckBox as CheckBoxIcon,
  CheckBoxOutlineBlank as CheckBoxOutlineBlankIcon,
} from "@mui/icons-material";
import { useHostContext } from "../context/HostContext";
import { HostGroup, Host } from "../types";
import { hostApi } from "../api";

const HostDetailView: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { mergeHosts } = useHostContext();

  const [group, setGroup] = useState<HostGroup | null>(
    location.state?.group || null
  );
  const [selectedHostIds, setSelectedHostIds] = useState<Set<string>>(
    new Set()
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!group && groupId) {
      fetchGroup();
    }
  }, [groupId, group]);

  const fetchGroup = async () => {
    if (!groupId) return;

    setLoading(true);
    try {
      const data = await hostApi.getHostGroup(groupId);
      setGroup(data);

      if (!data.consolidated) {
        setSelectedHostIds(new Set(data.similarHosts.map((h) => h.id)));
      }
    } catch (err) {
      setError("Failed to fetch host details");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleHostSelection = (hostId: string) => {
    setSelectedHostIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(hostId)) {
        newSet.delete(hostId);
      } else {
        newSet.add(hostId);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    if (group) {
      setSelectedHostIds(new Set(group.similarHosts.map((h) => h.id)));
    }
  };

  const handleDeselectAll = () => {
    setSelectedHostIds(new Set());
  };

  const handleMerge = async () => {
    if (selectedHostIds.size < 2) {
      alert("Please select at least 2 hosts to merge");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to merge ${selectedHostIds.size} host records? This action cannot be undone.`
    );

    if (!confirmed) return;

    setLoading(true);
    setError(null);

    try {
      await mergeHosts(Array.from(selectedHostIds));
      navigate("/");
    } catch (err) {
      setError("Failed to merge hosts. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getMergedPreview = (): Partial<Host> => {
    if (!group) return {};

    const selectedHosts = group.similarHosts.filter((h) =>
      selectedHostIds.has(h.id)
    );

    const allNames = new Set<string>();
    const allRoles = new Set<string>();
    const allProtocols = new Set<string>();
    let ipAddress = "";
    let os = "";

    selectedHosts.forEach((host) => {
      if (!ipAddress && host.ip_address) ipAddress = host.ip_address;
      if (!os && host.os) os = host.os;
      host.names.forEach((n) => allNames.add(n));
      host.roles.forEach((r) => allRoles.add(r));
      host.protocols.forEach((p) => allProtocols.add(p));
    });

    return {
      ip_address: ipAddress,
      names: Array.from(allNames),
      roles: Array.from(allRoles),
      protocols: Array.from(allProtocols),
      os,
    };
  };

  const renderProperty = (
    label: string,
    value: string | string[] | null | undefined,
    color?: "default" | "primary" | "success" | "info"
  ) => {
    return (
      <Box sx={{ mb: 2 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            textTransform: "uppercase",
            fontWeight: 600,
            letterSpacing: 0.5,
          }}
        >
          {label}
        </Typography>
        <Box sx={{ mt: 0.5 }}>
          {typeof value === "string" ? (
            <Typography
              variant="body1"
              fontFamily={label === "IP Address" ? "monospace" : "inherit"}
            >
              {value || "N/A"}
            </Typography>
          ) : Array.isArray(value) && value.length > 0 ? (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {value.map((item, idx) => (
                <Chip
                  key={idx}
                  label={item}
                  size="small"
                  color={color || "default"}
                  variant="outlined"
                />
              ))}
            </Box>
          ) : (
            <Typography
              variant="body2"
              color="text.secondary"
              fontStyle="italic"
            >
              None
            </Typography>
          )}
        </Box>
      </Box>
    );
  };

  const renderPreviewProperty = (
    label: string,
    value: string | string[] | null | undefined,
    count?: number
  ) => {
    return (
      <Box sx={{ mb: 2 }}>
        <Typography
          variant="caption"
          sx={{
            color: "rgba(255,255,255,0.9)",
            textTransform: "uppercase",
            fontWeight: 600,
            letterSpacing: 0.5,
          }}
        >
          {label} {count !== undefined && `(${count})`}
        </Typography>
        <Box sx={{ mt: 0.5 }}>
          {typeof value === "string" ? (
            <Typography
              variant="body1"
              sx={{ color: "white" }}
              fontFamily={label === "IP Address" ? "monospace" : "inherit"}
            >
              {value || "N/A"}
            </Typography>
          ) : Array.isArray(value) && value.length > 0 ? (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {value.map((item, idx) => (
                <Chip
                  key={idx}
                  label={item}
                  size="small"
                  sx={{
                    bgcolor: "rgba(255,255,255,0.2)",
                    color: "white",
                    border: "1px solid rgba(255,255,255,0.3)",
                  }}
                />
              ))}
            </Box>
          ) : (
            <Typography
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.7)", fontStyle: "italic" }}
            >
              None
            </Typography>
          )}
        </Box>
      </Box>
    );
  };

  if (loading && !group) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, textAlign: "center" }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Loading...</Typography>
      </Container>
    );
  }

  if (!group) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          Host group not found
        </Alert>
        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/")}
        >
          Back to List
        </Button>
      </Container>
    );
  }

  const mergedPreview = getMergedPreview();
  const canMerge = !group.consolidated && group.totalRecords > 1;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box
        sx={{
          mb: 3,
          display: "flex",
          alignItems: "center",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/")}
        >
          Back
        </Button>
        <Typography variant="h4" component="h1" sx={{ flex: 1 }}>
          Host Details
        </Typography>
        <Chip
          label={group.consolidated ? "Consolidated" : "Non-Consolidated"}
          color={group.consolidated ? "success" : "warning"}
        />
      </Box>

      {/* Error Message */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Merge Controls */}
      {canMerge && (
        <Paper sx={{ p: 2, mb: 3, bgcolor: "primary.50" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Typography variant="h6">Select Hosts to Merge</Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              <Button
                variant="outlined"
                size="small"
                startIcon={<CheckBoxIcon />}
                onClick={handleSelectAll}
              >
                Select All
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<CheckBoxOutlineBlankIcon />}
                onClick={handleDeselectAll}
              >
                Deselect All
              </Button>
              <Button
                variant="contained"
                color="success"
                startIcon={<MergeIcon />}
                onClick={handleMerge}
                disabled={selectedHostIds.size < 2 || loading}
              >
                {loading ? "Merging..." : `Merge ${selectedHostIds.size} Hosts`}
              </Button>
            </Stack>
          </Box>
        </Paper>
      )}

      <Grid container spacing={3}>
        {/* Similar Hosts Section */}
        <Grid item xs={12} lg={canMerge && selectedHostIds.size > 1 ? 8 : 12}>
          <Typography variant="h5" gutterBottom>
            {canMerge ? "Similar Host Records" : "Host Information"} (
            {group.totalRecords})
          </Typography>
          <Stack spacing={2}>
            {group.similarHosts.map((host, index) => (
              <Card
                key={host.id}
                variant="outlined"
                sx={{
                  borderWidth: 2,
                  borderColor: selectedHostIds.has(host.id)
                    ? "primary.main"
                    : "divider",
                  bgcolor: selectedHostIds.has(host.id)
                    ? "primary.50"
                    : "background.paper",
                }}
              >
                <CardContent>
                  {canMerge && (
                    <>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={selectedHostIds.has(host.id)}
                            onChange={() => toggleHostSelection(host.id)}
                          />
                        }
                        label={
                          <Typography variant="subtitle1" fontWeight={600}>
                            Record {index + 1}
                          </Typography>
                        }
                      />
                      <Divider sx={{ my: 2 }} />
                    </>
                  )}

                  {renderProperty("IP Address", host.ip_address)}
                  {renderProperty("Names", host.names, "default")}
                  {renderProperty("Roles", host.roles, "primary")}
                  {renderProperty("Protocols", host.protocols, "success")}
                  {renderProperty("Operating System", host.os)}
                  {renderProperty(
                    "Created",
                    new Date(host.createdAt).toLocaleString()
                  )}
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Grid>

        {/* Merge Preview Section */}
        {canMerge && selectedHostIds.size > 1 && (
          <Grid item xs={12} lg={4}>
            <Box sx={{ position: "sticky", top: 16 }}>
              <Typography variant="h5" gutterBottom>
                Merged Result Preview
              </Typography>
              <Card
                sx={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                }}
              >
                <CardContent>
                  {renderPreviewProperty(
                    "IP Address",
                    mergedPreview.ip_address
                  )}
                  {renderPreviewProperty(
                    "Names",
                    mergedPreview.names,
                    mergedPreview.names?.length
                  )}
                  {renderPreviewProperty(
                    "Roles",
                    mergedPreview.roles,
                    mergedPreview.roles?.length
                  )}
                  {renderPreviewProperty(
                    "Protocols",
                    mergedPreview.protocols,
                    mergedPreview.protocols?.length
                  )}
                  {renderPreviewProperty("Operating System", mergedPreview.os)}
                </CardContent>
              </Card>
            </Box>
          </Grid>
        )}
      </Grid>
    </Container>
  );
};

export default HostDetailView;
