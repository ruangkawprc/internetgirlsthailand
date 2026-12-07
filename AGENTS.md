<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep this as an intentionally minimal three-section landing page until more content is requested, so the brand can expand deliberately.
- Keep event recap photos and their accessible image viewer in a dedicated frontend component using CDN asset pointers, so media stays out of the repository and the landing page stays focused.
- Resolve recap CDN pointer URLs against the published Lovable origin in both gallery and viewer, so external hosting does not request Lovable-only asset paths on its own domain.
