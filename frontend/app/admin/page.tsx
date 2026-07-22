"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  getAllContent,
  createContent,
  updateContent,
  deleteContent,
} from "@/services/contentService";

import Navbar from "@/components/admin/Navbar";
import Sidebar from "@/components/admin/Sidebar";
import DashboardCard from "@/components/admin/DashboardCard";
import ContentForm from "@/components/admin/ContentForm";
import ContentTable from "@/components/admin/ContentTable";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setContents } from "@/redux/slices/contentSlice";
import { logout } from "@/redux/slices/authSlice";

export default function AdminDashboard() {
  const router = useRouter();

  // Redux
  const dispatch = useAppDispatch();

  const contents = useAppSelector(
    (state) => state.content.contents
  );

  // Local State
  const [page, setPage] = useState("");
  const [section, setSection] = useState("");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [buttonText, setButtonText] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/admin/login");
      return;
    }

    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      const data = await getAllContent();
      dispatch(setContents(data));
    } catch (err) {
      console.log(err);
    }
  };

  const addContent = async () => {
    try {
      const payload = {
        page,
        section,
        type: "hero",
        status: "published",
        content: {
          title,
          subtitle,
          description,
          image,
          buttonText,
        },
      };

      if (editingId) {
        await updateContent(editingId, payload);
      } else {
        await createContent(payload);
      }

      setPage("");
      setSection("");
      setTitle("");
      setSubtitle("");
      setDescription("");
      setImage("");
      setButtonText("");
      setEditingId(null);

      loadContent();
    } catch (err) {
      console.log(err);
    }
  };

  const editContent = (item: any) => {
    setEditingId(item._id);

    setPage(item.page);
    setSection(item.section);

    setTitle(item.content?.title || "");
    setSubtitle(item.content?.subtitle || "");
    setDescription(item.content?.description || "");
    setImage(item.content?.image || "");
    setButtonText(item.content?.buttonText || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const removeContent = async (id: string) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this content?"
      );

      if (!confirmDelete) return;

      await deleteContent(id);

      loadContent();
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(logout());
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar onLogout={handleLogout} />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-8">
          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <DashboardCard
              title="Total Content"
              value={contents.length}
            />

            <DashboardCard
              title="Published"
              value={
                contents.filter(
                  (item) => item.status === "published"
                ).length
              }
              color="bg-green-600"
            />

            <DashboardCard
              title="Draft"
              value={
                contents.filter(
                  (item) => item.status === "draft"
                ).length
              }
              color="bg-yellow-500"
            />
          </div>

          {/* Content Form */}
          <ContentForm
            editingId={editingId}
            page={page}
            section={section}
            title={title}
            subtitle={subtitle}
            description={description}
            image={image}
            buttonText={buttonText}
            setPage={setPage}
            setSection={setSection}
            setTitle={setTitle}
            setSubtitle={setSubtitle}
            setDescription={setDescription}
            setImage={setImage}
            setButtonText={setButtonText}
            onSubmit={addContent}
          />

          {/* Content Table */}
          <ContentTable
            contents={contents}
            onEdit={editContent}
            onDelete={removeContent}
          />
        </main>
      </div>
    </div>
  );
}