/** Original lettering is separated from the art so only the title and crown move. */
export function BannerLettering({ title, crown, height }: { title: string; crown: string; height: number }) {
  return <div className="gp-banner-lettering" aria-hidden="true" data-testid="banner-lettering">
    <img className="gp-banner-words" src={title} alt="" width={1920} height={height} />
    <img className="gp-banner-crown" src={crown} alt="" width={1920} height={height} />
  </div>;
}