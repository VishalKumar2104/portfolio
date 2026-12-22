import Link from "next/link";

import { FOOTER_DATA, PROFILE } from "@/constants";

export const Footer = () => {
  return (
    <footer className="w-full h-full bg-transparent text-gray-200 shadow-lg p-[15px] border-t border-[#2A0E61]/60 z-[20] relative">
      <div className="w-full flex flex-col items-center justify-center m-auto max-w-5xl">
        <div className="w-full h-full flex flex-col sm:flex-row items-center sm:items-start justify-around flex-wrap gap-10 py-6">
          {FOOTER_DATA.map((column) => {
            const isNavigation = column.title === "Navigation";

            return (
              <div
                key={column.title}
                className="min-w-[200px] h-auto flex flex-col items-center justify-start"
              >
                <h3 className="font-bold text-[16px] text-white mb-3">
                  {column.title}
                </h3>
                <div
                  className={
                    isNavigation
                      ? "grid grid-cols-2 sm:grid-cols-3 gap-x-10 gap-y-2 place-items-center"
                      : "grid grid-cols-2 gap-x-10 gap-y-2 place-items-center"
                  }
                >
                  {column.data.map(({ icon: Icon, name, link }) => {
                    const isExternal = link.startsWith("http");
                    return (
                      <Link
                        key={`${column.title}-${name}`}
                        href={link}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noreferrer noopener" : undefined}
                        className="flex flex-row items-center my-[8px] text-gray-300 hover:text-[#b49bff] transition"
                      >
                        {Icon && <Icon className="shrink-0" />}
                        <span
                          className={
                            Icon ? "text-[15px] ml-[8px]" : "text-[15px]"
                          }
                        >
                          {name}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mb-[20px] text-[15px] text-center text-gray-400">
          &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
