import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { HostGroup } from "../types";
import { hostApi } from "../api";

interface HostContextType {
  hostGroups: HostGroup[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  fetchHostGroups: (search?: string) => Promise<void>;
  mergeHosts: (hostIds: string[]) => Promise<void>;
  setSearchQuery: (query: string) => void;
}

const HostContext = createContext<HostContextType | undefined>(undefined);

export const useHostContext = () => {
  const context = useContext(HostContext);
  if (!context) {
    throw new Error("useHostContext must be used within HostProvider");
  }
  return context;
};

interface HostProviderProps {
  children: ReactNode;
}

export const HostProvider: React.FC<HostProviderProps> = ({ children }) => {
  const [hostGroups, setHostGroups] = useState<HostGroup[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchHostGroups = useCallback(async (search?: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await hostApi.getAllHostGroups(search);
      setHostGroups(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch host groups"
      );
      console.error("Error fetching host groups:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const mergeHosts = useCallback(
    async (hostIds: string[]) => {
      setLoading(true);
      setError(null);
      try {
        await hostApi.mergeHosts(hostIds);
        await fetchHostGroups(searchQuery);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to merge hosts");
        console.error("Error merging hosts:", err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchHostGroups, searchQuery]
  );

  const value: HostContextType = {
    hostGroups,
    loading,
    error,
    searchQuery,
    fetchHostGroups,
    mergeHosts,
    setSearchQuery,
  };

  return <HostContext.Provider value={value}>{children}</HostContext.Provider>;
};
