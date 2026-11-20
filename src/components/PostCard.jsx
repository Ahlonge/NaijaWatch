import { Link } from "react-router-dom";
import { formatWhen } from "../utils/media.js";

export default function PostCard({ post }) {
  const media = post.media?.[0];
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-ng-800 shadow-card light:border-ng-200 light:bg-white">
      <div className="flex items-start justify-between gap-3 p-4 pb-2">
        <div>
          <p className="text-sm font-semibold">{post.authorName}</p>
          <p className="text-xs text-white/60 light:text-ng-700">
            {post.state}
            {post.lga ? ` · ${post.lga}` : ""} · {formatWhen(post.createdAt)}
          </p>
        </div>
        <span className="rounded-full bg-ng-500/20 px-2 py-1 text-[11px] font-medium text-gold light:bg-ng-100 light:text-ng-700">
          {post.category}
        </span>
      </div>
      <Link to={`/post/${post.id}`} className="block px-4 pb-3">
        <h2 className="text-base font-bold leading-snug">{post.title}</h2>
        <p className="mt-1 line-clamp-3 text-sm text-white/80 light:text-ng-800">{post.body}</p>
      </Link>
      {media?.dataUrl && media.type === "image" && (
        <img src={media.dataUrl} alt="" className="max-h-64 w-full object-cover" />
      )}
      {media?.dataUrl && media.type === "video" && (
        <video src={media.dataUrl} controls className="max-h-64 w-full bg-black" preload="metadata" />
      )}
      <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-4 py-3 text-xs light:border-ng-100">
        <span className="text-white/70 light:text-ng-700">To: {post.agencyName}</span>
        <span className="ml-auto text-ng-300">True {post.votes.true}</span>
        <span className="text-red-300">False {post.votes.false}</span>
        <span className="text-white/50">{post.comments.length} comments</span>
      </div>
    </article>
  );
}
