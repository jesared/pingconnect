const requests = [
  {
    name: "Julien Morel",
    org: "SpinLab Paris",
    role: "Organizer",
    status: "Pending",
  },
  {
    name: "Ines Durand",
    org: "Smash Lille",
    role: "Organizer",
    status: "Pending",
  },
  {
    name: "Sami Benali",
    org: "TopSpin Lyon",
    role: "Organizer",
    status: "Approved",
  },
];

export default function SuperAdminAccessPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">Access requests</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Validate organizer access to the platform.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {requests.map((request) => (
          <div
            key={request.name}
            className="rounded-2xl border border-border bg-card p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold">{request.name}</h3>
                <p className="text-sm text-muted-foreground">{request.org}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Role: {request.role}
                </p>
              </div>
              <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                {request.status}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <button className="rounded-2xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
                Approve
              </button>
              <button className="rounded-2xl border border-border bg-card px-4 py-2 text-xs font-semibold">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
