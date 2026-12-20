import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers(){return [{source:'/parceiros/:path*',headers:[
   {key:'X-Frame-Options',value:'DENY'},
   {key:'Content-Security-Policy',value:"frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'"},
   {key:'Referrer-Policy',value:'no-referrer'},
   {key:'X-Content-Type-Options',value:'nosniff'}
  ]}]},
  // Libera acessos locais que configuramos  antes
  allowedDevOrigins: ['192.168.2.199', 'localhost:3000'],
  
  // Type checking is run explicitly before publishing.
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;