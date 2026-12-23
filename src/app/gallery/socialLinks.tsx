import { FaTiktok, FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';

const socialPlatforms = [
  { name: 'TikTok', href: 'https://www.tiktok.com/@mightygurkha', Icon: FaTiktok, bg: 'bg-black' },
  { name: 'Instagram', href: 'https://instagram.com/mighty_gurkhas', Icon: FaInstagram, bg: 'bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af]' },
  { name: 'Facebook', href: 'https://facebook.com/mightygurkha', Icon: FaFacebook, bg: 'bg-[#1877f2]' },
  { name: 'YouTube', href: 'https://youtube.com/@MightyGurkha', Icon: FaYoutube, bg: 'bg-[#ff0000]' },
];

export default function SocialLinks() {
  return (
    <section className="bg-[#e4e1d3] px-4 py-12 text-center">
      <h2 className="mb-6 text-2xl font-bold text-[#14261c]">
        For more, visit our social media pages
      </h2>
      <div className="flex flex-wrap justify-center gap-4">
        {socialPlatforms.map(({ name, href, Icon, bg }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${bg} flex items-center gap-3 rounded-full px-6 py-3 font-semibold text-white shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#14261c] motion-reduce:transform-none`}
          >
            <Icon className="text-2xl" aria-hidden="true" />
            {name}
          </a>
        ))}
      </div>
    </section>
  );
}