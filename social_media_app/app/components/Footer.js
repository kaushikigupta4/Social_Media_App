export default function Footer() {
  return (
    <footer className="w-full bg-black border-t border-2 py-4 text-center text-gray-500 text-sm ">
      <p>
        © {new Date().getFullYear()} <span className="text-green-400 font-semibold">SnapSphere</span>. 
        All rights reserved.
      </p>
      <div className="mt-2 flex justify-center space-x-4">
        <a href="#" className="hover:text-green-400 transition">About</a>
        <a href="#" className="hover:text-green-400 transition">Privacy</a>
        <a href="#" className="hover:text-green-400 transition">Terms</a>
      </div>
    </footer>
  );
}
