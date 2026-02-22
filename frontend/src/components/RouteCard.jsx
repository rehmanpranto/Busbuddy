const RouteCard = ({ route, onSelect, onRemove, isSelected, showActions = false }) => {
  return (
    <div className={`card p-6 transition-all duration-200 ${isSelected ? 'ring-2 ring-primary-500' : 'hover:shadow-xl'}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {route.routeName}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Route {route.routeNumber}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          route.isActive 
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
        }`}>
          {route.isActive ? 'Active' : 'Inactive'}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
          <span className="text-green-500">📍</span>
          <span className="text-sm">From: {route.startPoint}</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
          <span className="text-red-500">🏁</span>
          <span className="text-sm">To: {route.endPoint}</span>
        </div>
        {route.stops && route.stops.length > 0 && (
          <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
            <span className="text-blue-500">🛑</span>
            <span className="text-sm">{route.stops.length} stops</span>
          </div>
        )}
      </div>

      {route.schedule && (
        <div className="grid grid-cols-3 gap-2 mb-4">
          {route.schedule.morning?.startTime && (
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-2 text-center">
              <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">Morning</p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{route.schedule.morning.startTime}</p>
            </div>
          )}
          {route.schedule.afternoon?.startTime && (
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-2 text-center">
              <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">Afternoon</p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{route.schedule.afternoon.startTime}</p>
            </div>
          )}
          {route.schedule.evening?.startTime && (
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-2 text-center">
              <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">Evening</p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{route.schedule.evening.startTime}</p>
            </div>
          )}
        </div>
      )}

      {route.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {route.description}
        </p>
      )}

      {showActions && (
        <div className="flex space-x-2">
          {isSelected ? (
            <button
              onClick={() => onRemove(route._id)}
              className="btn-secondary flex-1"
            >
              Remove
            </button>
          ) : (
            <button
              onClick={() => onSelect(route._id)}
              className="btn-primary flex-1"
              disabled={isSelected}
            >
              Select Route
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default RouteCard;
