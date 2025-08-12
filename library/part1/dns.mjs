import dns from "dns";

// 1. Cari IP dari domain (pakai OS resolver, cepat)
dns.lookup("google.com", (err, address, family) => {
  console.log("IP address:", address); // misal: 142.250.x.x
  console.log("IP family:", family); // 4 = IPv4, 6 = IPv6
});

// 2. Resolve DNS A record (langsung ke server DNS)
dns.resolve4("google.com", (err, addresses) => {
  console.log("All IPv4 addresses:", addresses); // bisa banyak IP
});

// 3. Reverse lookup: dari IP ke domain
dns.reverse("8.8.8.8", (err, hostnames) => {
  console.log("Domain dari IP:", hostnames); // ['dns.google']
});

// 4. Dapatkan mail server domain (MX record)
dns.resolveMx("gmail.com", (err, addresses) => {
  console.log("Mail servers:", addresses);
});

// 5. Promise version (lebih modern)
import dnsPromises from "dns/promises";

const ip = await dnsPromises.lookup("openai.com");

console.info(ip);
