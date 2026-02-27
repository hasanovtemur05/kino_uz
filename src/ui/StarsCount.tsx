// components/StarRating.jsx


const Star = ({ filled }: { filled: number }) => {
  return (
    <svg
      className={`w-6 h-6 ${filled === 1 ? "text-yellow-400" : filled === 0.5 ? "text-yellow-300" : "text-gray-300"}`}
      fill={filled === 1 ? "currentColor" : "none"}
      viewBox="0 0 20 20"
      stroke="currentColor"
    >
      <defs>
        <linearGradient id="halfGradient">
          <stop offset="50%" stopColor="currentColor" />
          <stop offset="50%" stopColor="transparent" stopOpacity="1" />
        </linearGradient>
      </defs>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1"
        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.15c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.287 3.955c.3.921-.755 1.688-1.538 1.118l-3.36-2.44a1 1 0 00-1.176 0l-3.36 2.44c-.783.57-1.838-.197-1.538-1.118l1.287-3.955a1 1 0 00-.364-1.118L2.075 9.382c-.783-.57-.38-1.81.588-1.81h4.15a1 1 0 00.95-.69l1.286-3.955z"
        fill={filled === 0.5 ? "url(#halfGradient)" : filled === 1 ? "currentColor" : "none"}
      />
    </svg>
  );
};

const StarRating = ({ rating = 0, totalStars = 5 }) => {
  const stars = [];
  for (let i = 1; i <= totalStars; i++) {
    if (rating >= i) {
      stars.push(<Star key={i} filled={1} />);
    } else if (rating >= i - 0.5) {
      stars.push(<Star key={i} filled={0.5} />);
    } else {
      stars.push(<Star key={i} filled={0} />);
    }
  }

  return <div className="flex space-x-1">{stars}</div>;
};

export default StarRating;