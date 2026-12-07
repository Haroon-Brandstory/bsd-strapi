const getPreviewPathname = (
  uid: string,
  { locale, document }: { locale?: string; document: Record<string, any> | null }
): string | null => {
  void locale;

  if (!document) {
    return null;
  }

  switch (uid) {
    case 'api::blog.blog': {
      if (!document.blogSlug) {
        return '/blogs';
      }
      return `/blogs/${document.blogSlug}`;
    }
    case 'api::casestudy.casestudy': {
      if (!document.caseStudySlug) {
        return '/case-studies';
      }
      return `/case-studies/${document.caseStudySlug}`;
    }
    case 'api::location-page.location-page': {
      if (!document.fullPath) {
        return null;
      }
      return `/${String(document.fullPath).replace(/^\/+/, '')}`;
    }
    case 'api::landing-page.landing-page': {
      if (!document.fullPath) {
        return null;
      }
      return `/${String(document.fullPath).replace(/^\/+/, '')}`;
    }
    case 'api::industry.industry': {
      if (!document.pageSlug) {
        return '/industries';
      }
      return `/industries/${document.pageSlug}`;
    }
    case 'api::industry-report.industry-report': {
      if (!document.parentSlug) {
        return null;
      }
      if (!document.slug) {
        return `/industry-reports/${document.parentSlug}`;
      }
      return `/industry-reports/${document.parentSlug}/${document.slug}`;
    }
    default:
      return null;
  }
};

export default ({ env }) => {
  const clientUrl = env('CLIENT_URL');
  const previewSecret = env('PREVIEW_SECRET');

  return {
    auth: {
      secret: env('ADMIN_JWT_SECRET'),
    },
    apiToken: {
      salt: env('API_TOKEN_SALT'),
    },
    transfer: {
      token: {
        salt: env('TRANSFER_TOKEN_SALT'),
      },
    },
    secrets: {
      encryptionKey: env('ENCRYPTION_KEY'),
    },
    flags: {
      nps: env.bool('FLAG_NPS', true),
      promoteEE: env.bool('FLAG_PROMOTE_EE', true),
    },
    preview: {
      enabled: true,
      config: {
        allowedOrigins: clientUrl,
        async handler(uid, { documentId, locale, status }) {
          const document = await strapi.documents(uid).findOne({ documentId });
          const pathname = getPreviewPathname(uid, { locale, document });

          if (!pathname) {
            return null;
          }

          const urlSearchParams = new URLSearchParams({
            url: pathname,
            secret: previewSecret,
            status,
          });

          return `${clientUrl}/api/preview?${urlSearchParams}`;
        },
      },
    },
  };
};
