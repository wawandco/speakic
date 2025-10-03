import React from 'react';
declare const StatusBadge: ({ status }: {
    status: "completed" | "in-progress" | "not-started";
}) => React.JSX.Element;
export default StatusBadge;
