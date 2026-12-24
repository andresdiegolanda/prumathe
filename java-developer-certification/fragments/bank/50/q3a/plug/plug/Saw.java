package plug;

public class Saw implements api.Tool {
  private Saw() { }
  public String name() { return "saw"; }
  public api.Tool provider() {
    return new Saw();
  }
}
