// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Core Modules',
      collapsed: false,
      items: [
        '01-Introduction',
        '02-Installation',
        '03-DBM',
        '04-Tools',
        '05-DLB',
        '06-Dental',
        '07-3D',
        '08-Report',
        '09-Fusion',
        '14-Utilities',
      ],
    },
    {
      type: 'category',
      label: 'Optional Modules',
      collapsed: false,
      items: [
        '10-3D-Ceph',
        '11-X-Report',
        '12-In2Guide',
        '13-X-Image',
      ],
    },
    {
      type: 'category',
      label: 'Appendix & Support',
      collapsed: true,
      items: [
        'Appendix-A-Fine-Tuning',
        'Appendix-B-3D-Ceph-Formula',
        'Appendix-C-2D-Ceph-Formula',
        'Appendix-D-Uninstall',
        'Appendix-E-Backup-Restore',
        'Appendix-F-Troubleshooting',
        'Appendix-G-Shortcuts',
        'Appendix-H-License',
        'Appendix-I-Auto-Update',
      ],
    },
  ],
};

export default sidebars;
