import { useMemo, useState } from 'react';
import { Calendar, ChevronRight, MapPin, StickyNote, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  EmptyState,
  InformationCard,
  PageHeader,
  ProfileAvatar,
  SearchBar,
} from '../../components/common';
import { useCaregiverDashboard } from '../../hooks/useCaregiverDashboard';

/**
 * Assigned Elderly Clients Screen (/caregiver/clients)
 */
export function CaregiverClientsPage() {
  const navigate = useNavigate();
  const { clients } = useCaregiverDashboard();
  const [query, setQuery] = useState('');

  const filteredClients = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return clients;
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q) ||
        c.importantNotes.toLowerCase().includes(q)
    );
  }, [clients, query]);

  return (
    <div className="space-y-4">
      <PageHeader
        title="Client Care"
        subtitle="Assigned elderly clients and care profiles"
        backTo="/caregiver/home"
      />

      <SearchBar
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search clients by name or address..."
        ariaLabel="Search assigned clients"
      />

      {filteredClients.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No clients found"
          description="No assigned clients match your search."
        />
      ) : (
        <div className="space-y-3">
          {filteredClients.map((client) => (
            <button
              key={client.id}
              type="button"
              onClick={() => navigate(`/caregiver/clients/${client.id}/care-plan`)}
              className="w-full text-left cursor-pointer"
            >
              <InformationCard interactive padding="md">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <ProfileAvatar
                      name={client.name}
                      initials={client.initials}
                      size="lg"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-[#123D70]">
                          {client.name}
                        </h3>
                        <span className="rounded-full bg-[#E5F2FC] px-2 py-0.5 text-[11px] font-semibold text-[#087DBB]">
                          Age {client.age}
                        </span>
                      </div>
                      <p className="flex items-center gap-1.5 text-xs text-[#64748B]">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#087DBB]" aria-hidden="true" />
                        <span>{client.address}</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#17324D]">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-[#087DBB]" aria-hidden="true" />
                        <span>{client.scheduleSummary}</span>
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 shrink-0 text-[#64748B]" aria-hidden="true" />
                </div>

                <div className="mt-3 flex items-start gap-2 rounded-[12px] bg-[#F7FAFD] px-3 py-2 text-xs text-[#64748B]">
                  <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#087DBB]" aria-hidden="true" />
                  <span>{client.importantNotes}</span>
                </div>
              </InformationCard>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
