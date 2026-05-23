"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/site-data";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navigation">
      <div className="container">
        <div className="block">
          <nav className="navbar navbar-default">
            <div className="container-fluid">
              <div className="navbar-header">
                <button
                  type="button"
                  className="navbar-toggle collapsed"
                  aria-controls="main-navigation"
                  aria-expanded={open}
                  onClick={() => setOpen((current) => !current)}
                >
                  <span className="sr-only">Toggle navigation</span>
                  <span className="icon-bar" />
                  <span className="icon-bar" />
                  <span className="icon-bar" />
                </button>
                <Link className="navbar-brand" href="/">
                  <Image
                    className="img-responsive"
                    src={siteConfig.logo}
                    alt={siteConfig.title}
                    width={120}
                    height={58}
                    priority
                  />
                </Link>
              </div>

              <div
                id="main-navigation"
                className={`collapse navbar-collapse${open ? " in" : ""}`}
              >
                <ul className="nav navbar-nav navbar-right" id="top-nav">
                  {siteConfig.menu.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} onClick={() => setOpen(false)}>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </nav>
  );
}
