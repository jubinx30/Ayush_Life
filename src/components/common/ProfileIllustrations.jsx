/**
 * Friendly healthcare SVG illustration for the Caregiver profile card.
 */
export function CaregiverIllustration({ className = 'h-36 w-full' }) {
  return (
    <svg
      viewBox="0 0 280 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft sky backdrop */}
      <rect width="280" height="160" rx="16" fill="#E5F2FC" />
      <circle cx="232" cy="36" r="24" fill="#FFFFFF" fillOpacity="0.6" />
      <circle cx="48" cy="128" r="30" fill="#65B5E8" fillOpacity="0.2" />

      {/* Medical cross badge */}
      <rect x="206" y="24" width="32" height="32" rx="10" fill="#FFFFFF" />
      <path d="M222 33v14M215 40h14" stroke="#087DBB" strokeWidth="3" strokeLinecap="round" />

      {/* Caregiver torso / scrubs */}
      <path
        d="M94 160c0-25 18-42 46-42s46 17 46 42H94z"
        fill="#087DBB"
      />
      {/* Scrubs V-neck */}
      <path d="M126 118l14 18 14-18" fill="#123D70" />
      {/* Neck & head */}
      <rect x="131" y="102" width="18" height="20" rx="9" fill="#F6C8A8" />
      <circle cx="140" cy="80" r="26" fill="#F9D5BA" />
      {/* Hair */}
      <path
        d="M114 78c0-16 12-28 26-28s26 12 26 28c0 4-1 7-2 10-2-10-10-16-24-16s-22 6-24 16c-1-3-2-6-2-10z"
        fill="#123D70"
      />
      {/* Eyes & warm smile */}
      <circle cx="131" cy="81" r="2.2" fill="#17324D" />
      <circle cx="149" cy="81" r="2.2" fill="#17324D" />
      <path
        d="M133 91c2.5 3 11.5 3 14 0"
        stroke="#17324D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Clipboard */}
      <rect x="166" y="104" width="38" height="46" rx="7" fill="#FFFFFF" stroke="#65B5E8" strokeWidth="2" />
      <rect x="177" y="100" width="16" height="8" rx="3" fill="#123D70" />
      <path d="M174 120h22M174 130h16M174 140h18" stroke="#087DBB" strokeWidth="2.5" strokeLinecap="round" />

      {/* Stethoscope */}
      <path
        d="M123 122c0 12 7 20 17 20s17-8 17-20"
        stroke="#E5F2FC"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="140" cy="144" r="4.5" fill="#FFFFFF" stroke="#123D70" strokeWidth="2" />
    </svg>
  );
}

/**
 * Friendly healthcare SVG illustration for the Client / Family profile card.
 */
export function FamilyIllustration({ className = 'h-36 w-full' }) {
  return (
    <svg
      viewBox="0 0 280 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft sky backdrop */}
      <rect width="280" height="160" rx="16" fill="#E5F2FC" />
      <circle cx="54" cy="38" r="24" fill="#FFFFFF" fillOpacity="0.65" />
      <circle cx="228" cy="126" r="28" fill="#65B5E8" fillOpacity="0.2" />

      {/* Heart care badge */}
      <rect x="38" y="24" width="32" height="32" rx="10" fill="#FFFFFF" />
      <path
        d="M54 47s-7-4.4-7-9.2a4 4 0 017-2.5 4 4 0 017 2.5c0 4.8-7 9.2-7 9.2z"
        fill="#087DBB"
      />

      {/* Elderly loved one (left) */}
      <path d="M72 160c0-22 15-37 36-37s36 15 36 37H72z" fill="#65B5E8" />
      <path d="M97 123l11 14 11-14" fill="#FFFFFF" />
      <rect x="100" y="106" width="16" height="18" rx="8" fill="#F6C8A8" />
      <circle cx="108" cy="86" r="23" fill="#F9D5BA" />
      {/* Silver hair */}
      <path
        d="M85 83c0-14 10-24 23-24s23 10 23 24c-4-7-11-10-23-10s-19 3-23 10z"
        fill="#FFFFFF"
      />
      {/* Glasses */}
      <circle cx="100" cy="86" r="5.5" stroke="#123D70" strokeWidth="2" />
      <circle cx="116" cy="86" r="5.5" stroke="#123D70" strokeWidth="2" />
      <path d="M105.5 86h5" stroke="#123D70" strokeWidth="2" />
      {/* Smile */}
      <path
        d="M102 96c2.5 2.5 9.5 2.5 12 0"
        stroke="#17324D"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Family member / companion (right) */}
      <path d="M138 160c0-24 16-40 38-40s38 16 38 40h-76z" fill="#123D70" />
      <rect x="168" y="103" width="16" height="19" rx="8" fill="#F2BEA0" />
      <circle cx="176" cy="81" r="24" fill="#F6C9AD" />
      <path
        d="M152 79c0-15 11-26 24-26s24 11 24 26c-4-9-12-13-24-13s-20 4-24 13z"
        fill="#17324D"
      />
      <circle cx="168" cy="82" r="2.1" fill="#17324D" />
      <circle cx="184" cy="82" r="2.1" fill="#17324D" />
      <path
        d="M170 91c2.5 2.5 9.5 2.5 12 0"
        stroke="#17324D"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Supportive hand/arm link */}
      <path
        d="M134 138c8 5 18 5 26 0"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
