export default function LoadingScreen() {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
  
        <p className="mt-6 text-xl">Generating AI Insights...</p>
      </div>
    )
  }