import { Toaster } from "react-hot-toast";
//#TODO;
export default function CustomToaster() {
  return (
    <Toaster
      position="bottom-right"
      reverseOrder={false}
      gutter={10}
      containerStyle={{
        top: 16,
        left: 16,
        right: 16,
      }}
      toastOptions={{
        duration: 3500,
        style: {
          background: "#ffffff",
          color: "#334155",
          border: "1px solid #e5e7eb",
          borderLeft: "5px solid #FF593D",
          borderRadius: "10px",
          padding: "12px 16px",
          fontSize: "20px",
          fontWeight: "500",
          maxWidth: "min(360px, calc(100vw - 32px))",
          boxShadow: "0 4px 15px rgba(0,0,0,0.10)",
        },
        success: {
          style: {
            borderLeft: "5px solid #16a34a",
          },
          iconTheme: {
            primary: "#16a34a",
            secondary: "#ffffff",
          },
        },
        error: {
          style: {
            borderLeft: "5px solid #dc2626",
          },
          iconTheme: {
            primary: "#dc2626",
            secondary: "#ffffff",
          },
        },
      }}
    />
  );
}
