import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { linkService } from "../../api.services/link.service";

const RedirectPage = () => {
  const { shortCode } = useParams<{ shortCode: string }>();
  console.log("shortcode", shortCode);

  useEffect(() => {
    const redirectToOriginalUrl = async () => {
      if (!shortCode) return;
      try {
        const data = await linkService.getOriginalUrl(shortCode);

        const originalUrl = data.originalUrl;

        window.location.href = originalUrl;
      } catch (error) {
        console.error("Failed to redirect:", error);
      }
    };

    if (shortCode) {
      redirectToOriginalUrl();
    }
  }, [shortCode]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p>Redirecting you to your destination...</p>
    </div>
  );
};

export default RedirectPage;
