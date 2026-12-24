package plug;

public class Saw implements api.Tool {
  private Saw() { }
  public String name() { return "saw"; }
  public static api.Tool provide(int n) {
    return new Saw();
  }
}
