package plug;

public class Saw implements api.Tool {
  private Saw() { }
  public String name() { return "saw"; }
  public static Object provider() {
    return new Saw();
  }
}
