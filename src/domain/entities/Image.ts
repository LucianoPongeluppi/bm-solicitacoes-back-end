type ImageProps = {
  id?: string | null;
  url: string;
};

export class Image {
  public readonly id: string | null;
  public readonly url: string;

  constructor(props: ImageProps) {
    this.id = props.id ?? null;
    this.url = props.url;
  }
}
