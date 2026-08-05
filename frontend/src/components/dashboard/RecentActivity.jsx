const RecentActivity = ({ activities }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-xl font-bold mb-5">
        Recent Activity
      </h2>

      {activities.length === 0 ? (
        <p className="text-gray-500">
          No recent activity yet.
        </p>
      ) : (
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity._id}
              className="flex items-center justify-between border-b pb-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                  style={{
                    backgroundColor:
                      activity.habit.color,
                  }}
                >
                  {activity.habit.icon}
                </div>

                <div>
                  <p className="font-semibold">
                    {activity.habit.title}
                  </p>

                  <p className="text-sm text-gray-500">
                    {activity.habit.category}
                  </p>
                </div>
              </div>

              <span className="text-xs text-gray-400">
                {new Date(
                  activity.completedAt
                ).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentActivity;