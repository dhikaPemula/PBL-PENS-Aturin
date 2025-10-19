"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./detail.module.css";
import Badge from "../../core/widgets/badge/buildbadge/badge";
import clockIcon from "/assets/home/clock.svg";
import editIcon from "/assets/task/edit.svg";
import calendarIcon from "/assets/home/jadwal-black.svg";

const Detail = ({ isOpen, onClose, data, type = "activity", onEdit }) => {
  // ESC key & backdrop click handler
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  // Fungsi untuk format tanggal
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Format waktu
  const formatTime = (timeString) => {
    if (!timeString) return "";
    return timeString.slice(0, 5); // HH:MM format
  };

  // Format durasi menjadi format yang sama dengan TaskCard
  const formatDuration = (durationString) => {
    if (!durationString) return "Tidak ada durasi estimasi";

    // Handle HH:MM:SS atau HH:MM format
    if (durationString.includes(":")) {
      const parts = durationString.split(":");
      const hours = parseInt(parts[0]);
      const minutes = parseInt(parts[1]);

      if (hours > 0 && minutes > 0) {
        return `${hours} jam ${minutes} menit`;
      } else if (hours > 0) {
        return `${hours} jam`;
      } else if (minutes > 0) {
        return `${minutes} menit`;
      }
    }

    return `${durationString}`;
  };

  // Helper functions untuk mendapatkan data berdasarkan type
  const getTitle = () => {
    if (!data) return "";
    if (type === "activity") {
      return (
        data.judul || data.activity_title || data.title || "Detail Aktivitas"
      );
    }
    return data.task_title || data.title || "Detail Tugas";
  };

  const getDescription = () => {
    if (!data) return "";
    if (type === "activity") {
      return data.deskripsi || data.activity_description || data.description;
    }
    return data.task_description || data.description;
  };

  const getCategory = () => {
    if (!data) return "";
    if (type === "activity") {
      return data.kategori || data.activity_category || data.category;
    }
    return data.task_category || data.category;
  };

  const getDate = () => {
    if (!data) return "";
    if (type === "activity") {
      return data.tanggal || data.activity_date || data.date;
    }
    return data.task_deadline || data.deadline;
  };

  const getTime = () => {
    if (!data || type !== "activity") return null;

    const timeData = {
      start:
        data.waktuMulai ||
        data.activity_start_time ||
        data.jam_mulai ||
        data.start_time,
      end:
        data.waktuSelesai ||
        data.activity_complete_time ||
        data.jam_selesai ||
        data.end_time,
    };

    return timeData;
  };

  const getDuration = () => {
    if (!data) return "";
    if (type === "activity") {
      return data.estimasi_durasi || data.duration;
    }
    return data.estimated_task_duration || data.estimation;
  };

  const getEditButtonText = () => {
    return type === "activity" ? "Ubah Aktivitas" : "Ubah Tugas";
  };

  // Backdrop click handler
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div className={styles.overlay} onClick={handleBackdropClick}>
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>
            {type === "activity" ? "Detail Aktivitas" : "Detail Tugas"}
          </h2>
          <div className={styles.headerButtons}>
            {/* Tombol Edit */}
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(data)}
                className={styles.editButton}
                aria-label={getEditButtonText()}
              >
                <img src={editIcon} alt="Edit" className={styles.editIcon} />
                <span className={styles.editText}>{getEditButtonText()}</span>
              </button>
            )}
            {/* Tombol Close */}
            <button
              type="button"
              onClick={onClose}
              className={styles.closeButton}
              aria-label="Tutup"
            >
              ×
            </button>
          </div>
        </div>
        <div className={styles.container}>
          {/* Badge */}
          {getCategory() && (
            <div className={styles.badgeContainer}>
              <Badge name={getCategory().toLowerCase()} size="small" />
            </div>
          )}

          {/* Content */}
          <div className={styles.content}>
            {/* Judul */}
            {getTitle() && (
              <div className={styles.field}>
                <label className={styles.label}>
                  {type === "activity" ? "Judul Aktivitas" : "Judul Tugas"}
                </label>
                <div className={styles.readOnlyField}>
                  {type === "activity"
                    ? data?.judul || data?.activity_title
                    : data?.task_title || data?.title || "-"}
                </div>
              </div>
            )}

            {/* Deskripsi */}
            {getDescription() && (
              <>
                <div className={styles.field}>
                  <label className={styles.label}>Deskripsi</label>
                  <div className={styles.readOnlyField}>
                    {getDescription() || "-"}
                  </div>
                </div>
              </>
            )}

            {/* Garis Tengah */}
            <div className={styles.divider} />

            {/* Durasi/Estimasi dan Tanggal/Deadline - horizontal layout */}
            <div className={styles.timeFields}>
              {/* Durasi/Estimasi */}
              {getDuration() && (
                <div className={styles.field}>
                  <label className={styles.label}>
                    {type === "activity" ? "Estimasi Durasi" : "Estimasi Waktu"}
                  </label>
                  <div className={styles.clock}>
                    <img
                      src={clockIcon}
                      alt="Clock"
                      className={styles.clockIcon}
                    />
                    <div className={styles.readOnlyField}>
                      {formatDuration(getDuration()) || "-"}
                    </div>
                  </div>
                </div>
              )}

              {/* Tanggal/Deadline */}
              <div className={styles.field}>
                <label className={styles.label}>
                  {type === "activity" ? "Tanggal" : "Batas Waktu"}
                </label>
                <div className={styles.clock}>
                  <img
                    src={calendarIcon}
                    alt="Calendar"
                    className={styles.clockIcon}
                  />
                  <div className={styles.readOnlyField}>
                    {formatDate(getDate()) || "-"}
                  </div>
                </div>
              </div>
            </div>

            {/* Task Completed At - hanya untuk task dan jika task_completed_at tidak null */}
            {type === "task" && data?.task_completed_at && (
              <div className={styles.completedSection}>
                <span className={styles.completedLabel}>Diselesaikan pada</span>
                <span className={styles.completedDate}>
                  {(() => {
                    const completedDate = new Date(data.task_completed_at);
                    return completedDate.toLocaleDateString("id-ID", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    }) + " pukul " + completedDate.toLocaleTimeString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                    });
                  })()}
                </span>
              </div>
            )}

            {/* Waktu - hanya untuk activity dan hanya jika ada data waktu */}
            {type === "activity" &&
              (() => {
                const timeData = getTime();
                const hasStartTime = timeData?.start && timeData.start !== "";
                const hasEndTime = timeData?.end && timeData.end !== "";

                if (!hasStartTime && !hasEndTime) return null;

                return (
                  <div className={styles.timeFields}>
                    {hasStartTime && (
                      <div className={styles.field}>
                        <label className={styles.label}>Waktu Mulai</label>
                        <div className={styles.clock}>
                          <img
                            src={clockIcon}
                            alt="Clock"
                            className={styles.clockIcon}
                          />
                          <div className={styles.readOnlyField}>
                            {formatTime(timeData.start)}
                          </div>
                        </div>
                      </div>
                    )}
                    {hasEndTime && (
                      <div className={styles.field}>
                        <label className={styles.label}>Waktu Selesai</label>
                        <div className={styles.clock}>
                          <img
                            src={clockIcon}
                            alt="Clock"
                            className={styles.clockIcon}
                          />
                          <div className={styles.readOnlyField}>
                            {formatTime(timeData.end)}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Detail;
