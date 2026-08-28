"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Linkedin, Loader2, Mail } from "lucide-react";
import Form from "next/form";
import { useState } from "react";
import { useForm } from "@formspree/react";
import { Toaster } from "./ui/sonner";
import { toast } from "sonner";
import {
  capitalizeFirst,
  getObjectEmptyKeys,
  objectHasEmptyValue,
} from "@/lib/utils";

type MessageForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const t = useTranslations();
  const [errorMessages, setErrorMessages] = useState<MessageForm>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [state, handleSubmit] = useForm(
    process.env.NEXT_PUBLIC_FORMSPREE_ID || "",
  );

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const data = {
      name: formData.get("name")?.toString(),
      email: formData.get("email")?.toString(),
      subject: formData.get("subject")?.toString(),
      message: formData.get("message")?.toString(),
    };

    if (objectHasEmptyValue(data)) {
      getObjectEmptyKeys(data).map((value) => {
        setErrorMessages((prev) => ({
          ...prev,
          [value]: `${capitalizeFirst(value)} ${t("contact.form_card.unvalidated")}`,
        }));
      });
      return;
    }

    try {
      await handleSubmit(data);
      toast.success(t("contact.form_card.success"), {
        position: "top-right",
      });
    } catch (error) {
      console.error(error);

      toast.error(t("contact.form_card.error"), {
        position: "top-right",
      });
    } finally {
      setErrorMessages({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }
  };

  const MessageForm = () => {
    return (
      <Form action={""} onSubmit={handleFormSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">{t("contact.form_card.name")}</Label>
            <Input
              type="text"
              placeholder={t("common.your_full_name")}
              id="name"
              name="name"
            />
            <small className="text-red-600">{errorMessages.name}</small>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">{t("contact.form_card.email")}</Label>
            <Input
              type="email"
              placeholder={t("common.your_email")}
              id="email"
              name="email"
            />
            <small className="text-red-600">{errorMessages.email}</small>
          </div>
        </div>
        <div className="flex flex-col gap-2 mb-6">
          <Label htmlFor="subject">{t("contact.form_card.subject")}</Label>
          <Input
            type="text"
            placeholder={t("common.about_subject")}
            id="subject"
            name="subject"
          />
          <small className="text-red-600">{errorMessages.subject}</small>
        </div>
        <div className="flex flex-col gap-2 mb-6">
          <Label htmlFor="message">{t("contact.form_card.message")}</Label>
          <Textarea
            rows={5}
            placeholder={t("common.project_message")}
            id="message"
            name="message"
          />
          <small className="text-red-600">{errorMessages.message}</small>
        </div>
        <Button className="w-full" type="submit" disabled={state.submitting}>
          {t("contact.form_card.button")}{" "}
          {state.submitting && <Loader2 className="animate-spin" />}
        </Button>
      </Form>
    );
  };

  return (
    <section id="contact-section" className="flex justify-center w-full">
      <div className="max-w-7xl w-full px-9 py-5 mt-20 mb-32">
        <div className="w-full text-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "all" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-semibold"
          >
            {t("contact.title")}
          </motion.h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="grid md:grid-cols-[3fr_1fr] items-center gap-4 mt-20"
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">
                {t("contact.form_card.title")}
              </CardTitle>
              <CardDescription>{t("contact.form_card.subtitle")}</CardDescription>
            </CardHeader>
            <CardContent>
              <MessageForm />
            </CardContent>
          </Card>
          <div className="flex flex-col">
            <h4 className="text-2xl font-bold text-center mb-5 mb:mb-10">
              {t("contact.direct.title")}
            </h4>
            <Card
              className="transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-[#004a4b] cursor-pointer mb-6"
              onClick={() => {
                window.open("mailto:mfarisrafi048@gmail.com", "_blank");
              }}
            >
              <CardContent className="flex items-center gap-4">
                <Mail />
                <div className="flex flex-col">
                  <p className="text-muted-foreground">Email</p>
                  <p>mfarisrafi048@gmail.com</p>
                </div>
              </CardContent>
            </Card>
            <Card
              className="transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-[#004a4b] cursor-pointer mb-6"
              onClick={() => {
                window.open(
                  "https://www.linkedin.com/in/muhammad-faris-rafi-230a2022b/",
                  "_blank",
                );
              }}
            >
              <CardContent className="flex items-center gap-4">
                <Linkedin />
                <div className="flex flex-col">
                  <p className="text-muted-foreground">LinkedIn</p>
                  <p>Muhammad Faris Rafi</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>

      <Toaster />
    </section>
  );
}
