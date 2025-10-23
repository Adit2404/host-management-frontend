import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import HostListView from "../components/HostListView";
import { HostProvider } from "../context/HostContext";
import { hostApi } from "../api";

vi.mock("../api");

const mockHostGroups = [
  {
    groupId: "1",
    primaryHost: {
      id: "1",
      ip_address: "192.168.1.10",
      names: ["web01.example.com"],
      roles: ["web_server"],
      protocols: ["HTTP", "HTTPS"],
      os: "Ubuntu 22.04",
      createdAt: "2024-01-01T00:00:00",
      consolidated: false,
      sourceRecordIds: [],
    },
    similarHosts: [],
    totalRecords: 2,
    consolidated: false,
  },
];

const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <HostProvider>{component}</HostProvider>
    </BrowserRouter>
  );
};

describe("HostListView", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders loading state initially", () => {
    vi.mocked(hostApi.getAllHostGroups).mockImplementation(
      () => new Promise(() => {})
    );

    renderWithProviders(<HostListView />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it("renders host groups after loading", async () => {
    vi.mocked(hostApi.getAllHostGroups).mockResolvedValue(mockHostGroups);

    renderWithProviders(<HostListView />);

    await waitFor(() => {
      expect(screen.getByText("192.168.1.10")).toBeInTheDocument();
      expect(screen.getByText(/web01.example.com/)).toBeInTheDocument();
    });
  });

  it("handles search functionality", async () => {
    vi.mocked(hostApi.getAllHostGroups).mockResolvedValue(mockHostGroups);

    renderWithProviders(<HostListView />);

    await waitFor(() => {
      expect(screen.getByText("192.168.1.10")).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/search hosts/i);
    const searchButton = screen.getByText("Search");

    fireEvent.change(searchInput, { target: { value: "web01" } });
    fireEvent.click(searchButton);

    await waitFor(() => {
      expect(vi.mocked(hostApi.getAllHostGroups)).toHaveBeenCalledWith("web01");
    });
  });

  it("displays no data message when no hosts", async () => {
    vi.mocked(hostApi.getAllHostGroups).mockResolvedValue([]);

    renderWithProviders(<HostListView />);

    await waitFor(() => {
      expect(
        screen.getByText(/no host records available/i)
      ).toBeInTheDocument();
    });
  });

  it("expands and collapses group rows", async () => {
    const groupWithMultiple = {
      ...mockHostGroups[0],
      similarHosts: [
        mockHostGroups[0].primaryHost,
        {
          ...mockHostGroups[0].primaryHost,
          id: "2",
          ip_address: "192.168.1.11",
        },
      ],
    };

    vi.mocked(hostApi.getAllHostGroups).mockResolvedValue([groupWithMultiple]);

    renderWithProviders(<HostListView />);

    await waitFor(() => {
      expect(screen.getByText("192.168.1.10")).toBeInTheDocument();
    });

    const expandButton = screen.getByLabelText("Expand");
    fireEvent.click(expandButton);

    await waitFor(() => {
      expect(screen.getByText("192.168.1.11")).toBeInTheDocument();
    });
  });
});
