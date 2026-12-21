import { useCallback, useEffect, useState } from "react";

import {
  FiHeart,
  FiBookmark,
  FiSend,
  FiMoreHorizontal,
  FiSearch,
  FiEdit,
  FiTrash2,
  FiCamera,
} from "react-icons/fi";

import {
  Avatar,
  Button,
  IconButton,
  Input,
  Textarea,
  Modal,
  Drawer,
  Dropdown,
  Tooltip,
  Loader,
  Skeleton,
  Toast,
  EmptyState,
  ErrorState,
  ConfirmDialog,
  MediaCarousel,
  VideoPlayer,
} from "./components/common";

function createDemoImage(color, label) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="600"
         height="600"
         viewBox="0 0 600 600">
      <rect width="600" height="600" fill="${color}" />
      <text
        x="300"
        y="300"
        text-anchor="middle"
        dominant-baseline="middle"
        font-family="Arial"
        font-size="36"
        fill="#ffffff"
      >
        ${label}
      </text>
    </svg>
  `;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const demoMedia = [
  {
    id: 1,
    type: "image",
    src: createDemoImage("#536d9b", "Demo Image 1"),
    alt: "Blue demo image",
  },
  {
    id: 2,
    type: "image",
    src: createDemoImage("#967259", "Demo Image 2"),
    alt: "Brown demo image",
  },
  {
    id: 3,
    type: "image",
    src: createDemoImage("#52796f", "Demo Image 3"),
    alt: "Green demo image",
  },
];

function DemoSection({ title, children }) {
  return (
    <section className="ig-demo-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState("light");
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const [username, setUsername] = useState("");
  const [caption, setCaption] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const [videoSrc, setVideoSrc] = useState("");

  const [toast, setToast] = useState({
    open: false,
    message: "",
    type: "success",
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, [theme]);

  useEffect(() => {
    return () => {
      if (videoSrc) {
        URL.revokeObjectURL(videoSrc);
      }
    };
  }, [videoSrc]);

  function toggleTheme() {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  }

  function showToast(message, type = "success") {
    setToast({
      open: true,
      message,
      type,
    });
  }

  const closeToast = useCallback(() => {
    setToast((current) => ({
      ...current,
      open: false,
    }));
  }, []);

  function handleVideoSelect(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("video/")) {
      showToast("Select a valid video file", "error");
      return;
    }

    setVideoSrc(URL.createObjectURL(file));
  }

  return (
    <main
      className="container flex-column gap-4"
      style={{ paddingBlock: "var(--space-8)" }}
    >
      <header className="flex items-center justify-between flex-wrap gap-3">
        <h1>Instagram Clone</h1>

        <Button
          variant="secondary"
          onClick={toggleTheme}
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </Button>
      </header>

      <p className="text-secondary">
        Phase 4 — Reusable UI Components Showcase
      </p>

      <p className="text-secondary">
        Unofficial educational frontend project.
      </p>

      {/* 1. Avatar */}

      <DemoSection title="1. Avatar">
        <div className="ig-demo-row">
          <Avatar size={24} />
          <Avatar size={32} />
          <Avatar size={44} />
          <Avatar size={64} hasStory />
          <Avatar size={80} hasStory />

          <Avatar
            src={demoMedia[0].src}
            size={64}
            alt="Demo profile"
          />
        </div>
      </DemoSection>

      {/* 2. Button */}

      <DemoSection title="2. Button">
        <div className="ig-demo-row">
          <Button
            onClick={() => showToast("Follow clicked")}
          >
            Follow
          </Button>

          <Button
            variant="secondary"
            onClick={() => showToast("Message clicked", "info")}
          >
            Message
          </Button>

          <Button
            variant="danger"
            onClick={() => setConfirmOpen(true)}
          >
            Delete
          </Button>

          <Button variant="ghost">
            Ghost
          </Button>

          <Button disabled>
            Disabled
          </Button>

          <Button loading>
            Loading
          </Button>
        </div>
      </DemoSection>

      {/* 3. IconButton */}

      <DemoSection title="3. IconButton">
        <div className="ig-demo-row">
          <IconButton
            label="Like post"
            active={liked}
            aria-pressed={liked}
            onClick={() => setLiked(!liked)}
          >
            <FiHeart
              fill={liked ? "currentColor" : "none"}
            />
          </IconButton>

          <IconButton
            label="Save post"
            aria-pressed={saved}
            onClick={() => setSaved(!saved)}
          >
            <FiBookmark
              fill={saved ? "currentColor" : "none"}
            />
          </IconButton>

          <IconButton
            label="Share post"
            onClick={() => showToast("Share clicked", "info")}
          >
            <FiSend />
          </IconButton>
        </div>
      </DemoSection>

      {/* 4. Input */}

      <DemoSection title="4. Input">
        <Input
          label="Username"
          placeholder="Enter demo username"
          value={username}
          onChange={(event) =>
            setUsername(event.target.value)
          }
        />

        <Input
          label="Validation example"
          placeholder="Example error"
          error="This field is required"
        />

        <Input
          label="Disabled input"
          placeholder="Disabled"
          disabled
        />
      </DemoSection>

      {/* 5. Textarea */}

      <DemoSection title="5. Textarea">
        <Textarea
          label="Caption"
          placeholder="Write a caption..."
          maxLength={2200}
          value={caption}
          onChange={(event) =>
            setCaption(event.target.value)
          }
        />
      </DemoSection>

      {/* 6. Modal */}

      <DemoSection title="6. Modal">
        <Button onClick={() => setModalOpen(true)}>
          Open Modal
        </Button>
      </DemoSection>

      {/* 7. Drawer */}

      <DemoSection title="7. Drawer">
        <Button
          variant="secondary"
          onClick={() => setDrawerOpen(true)}
        >
          <FiSearch />
          Open Search Drawer
        </Button>
      </DemoSection>

      {/* 8. Dropdown */}

      <DemoSection title="8. Dropdown">
        <div className="ig-demo-row">
          <span>Post options</span>

          <Dropdown
            trigger={<FiMoreHorizontal />}
            align="left"
            items={[
              {
                id: "edit",
                label: "Edit",
                icon: <FiEdit />,
                onClick: () =>
                  showToast("Edit clicked", "info"),
              },
              {
                id: "save",
                label: "Save",
                icon: <FiBookmark />,
                onClick: () =>
                  showToast("Post saved"),
              },
              {
                id: "delete",
                label: "Delete",
                icon: <FiTrash2 />,
                danger: true,
                onClick: () =>
                  setConfirmOpen(true),
              },
            ]}
          />
        </div>
      </DemoSection>

      {/* 9. Tooltip */}

      <DemoSection title="9. Tooltip">
        <div className="ig-demo-row">
          <Tooltip text="Like post">
            <IconButton label="Like post">
              <FiHeart />
            </IconButton>
          </Tooltip>

          <Tooltip text="Save post">
            <IconButton label="Save post">
              <FiBookmark />
            </IconButton>
          </Tooltip>
        </div>
      </DemoSection>

      {/* 10. Loader */}

      <DemoSection title="10. Loader">
        <div className="ig-demo-row">
          <Loader size={16} />
          <Loader size={24} />
          <Loader size={32} />
          <Loader size={48} />
        </div>
      </DemoSection>

      {/* 11. Skeleton */}

      <DemoSection title="11. Skeleton">
        <div className="flex items-center gap-3">
          <Skeleton width={44} height={44} circle />

          <div className="flex-column flex-1 gap-2">
            <Skeleton width="60%" height={12} />
            <Skeleton width="35%" height={10} />
          </div>
        </div>

        <Skeleton height={220} />
        <Skeleton width="80%" height={14} />
        <Skeleton width="50%" height={14} />
      </DemoSection>

      {/* 12. Toast */}

      <DemoSection title="12. Toast">
        <div className="ig-demo-row">
          <Button
            onClick={() =>
              showToast("Post saved successfully")
            }
          >
            Success Toast
          </Button>

          <Button
            variant="danger"
            onClick={() =>
              showToast("Something went wrong", "error")
            }
          >
            Error Toast
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              showToast("Demo notification", "info")
            }
          >
            Info Toast
          </Button>
        </div>
      </DemoSection>

      {/* 13. EmptyState */}

      <DemoSection title="13. EmptyState">
        <EmptyState
          icon={<FiCamera />}
          title="No Posts Yet"
          description="Your posts will appear here."
          actionLabel="Create Post"
          onAction={() => setModalOpen(true)}
        />
      </DemoSection>

      {/* 14. ErrorState */}

      <DemoSection title="14. ErrorState">
        <ErrorState
          title="Unable to load posts"
          description="Please try again."
          onRetry={() =>
            showToast("Retry clicked", "info")
          }
        />
      </DemoSection>

      {/* 15. ConfirmDialog */}

      <DemoSection title="15. ConfirmDialog">
        <Button
          variant="danger"
          onClick={() => setConfirmOpen(true)}
        >
          Delete Demo Post
        </Button>
      </DemoSection>

      {/* 16. MediaCarousel */}

      <DemoSection title="16. MediaCarousel">
        <div className="ig-demo-media">
          <MediaCarousel items={demoMedia} />
        </div>
      </DemoSection>

      {/* 17. VideoPlayer */}

      <DemoSection title="17. VideoPlayer">
        <Input
          label="Select a local demo video"
          type="file"
          accept="video/*"
          onChange={handleVideoSelect}
        />

        <VideoPlayer
          src={videoSrc}
          controls
          label="Local demo video"
        />
      </DemoSection>

      {/* Modal */}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create new post"
      >
        <div className="flex-column gap-4">
          <EmptyState
            title="Create Post"
            description="Post creation will be implemented in Phase 11."
          />

          <Button
            fullWidth
            onClick={() => setModalOpen(false)}
          >
            Close
          </Button>
        </div>
      </Modal>

      {/* Drawer */}

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Search"
      >
        <div className="flex-column gap-4">
          <Input placeholder="Search demo users" />

          <p className="text-secondary">
            Actual search functionality will be
            implemented in Phase 18.
          </p>
        </div>
      </Drawer>

      {/* ConfirmDialog */}

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Delete post?"
        message="This is a demonstration. No real post will be deleted."
        confirmLabel="Delete"
        danger
        onConfirm={() => {
          setConfirmOpen(false);
          showToast("Demo deletion confirmed");
        }}
      />

      {/* Toast */}

      <Toast
        open={toast.open}
        message={toast.message}
        type={toast.type}
        onClose={closeToast}
      />
    </main>
  );
}

export default App;