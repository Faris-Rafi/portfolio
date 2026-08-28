"use client";

import moment from "moment";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="flex justify-center w-full">
      <div className="max-w-7xl w-full">
        <hr />
        <p className="text-center text-muted-foreground py-6">
          {t("footer.portfolio")} &copy; {moment().year()}
        </p>
      </div>
    </footer>
  );
}
