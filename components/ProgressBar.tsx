interface Props {
    progress: number
  }
  
  export default function ProgressBar({ progress }: Props) {
    return (
      <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-purple-600 to-cyan-500 h-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    )
  }