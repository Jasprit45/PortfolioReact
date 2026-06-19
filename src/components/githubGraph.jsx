import {GitHubCalendar} from "react-github-calendar";

export const  Github = () => {
  return (
    <div className="bg-black border border-white/10 text-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold mb-4">
        GitHub Contributions
      </h2>

      <div className="flex justify-center">
        <GitHubCalendar
          username="Jasprit45"
          blockSize={11}
          blockMargin={4}
          fontSize={11}
        />
      </div>
    </div>
  );
}
