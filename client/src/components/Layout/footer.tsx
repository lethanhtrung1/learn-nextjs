import Link from "next/link";
import { IoMailOutline } from "react-icons/io5";
import { PiFacebookLogo, PiInstagramLogo, PiPhone, PiTiktokLogo, PiYoutubeLogo } from "react-icons/pi";

export default function Footer() {
    return (
        <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 mt-12">
            <div className="border-t border-gray-300 dark:border-gray-700 mt-8 py-6 text-center text-sm text-gray-600 dark:text-gray-400">
                Footer
                {/* © {new Date().getFullYear()} Sport Store. All rights reserved. */}
            </div>
        </footer>
    );
}
