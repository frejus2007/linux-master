interface LoadingSpinnerProps {
  size?: "small" | "medium" | "large";
  className?: string;
}

export default function LoadingSpinner({ size = "medium", className = "" }: LoadingSpinnerProps) {
  const sizeClasses = {
    small: "loading-spinner-small",
    medium: "loading-spinner",
    large: "loading-spinner-large",
  };

  return <div className={`${sizeClasses[size]} ${className}`} />;
}

