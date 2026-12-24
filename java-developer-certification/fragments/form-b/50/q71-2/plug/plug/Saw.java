package plug;

public class Saw implements api.Tool {
  String n = "new";
  public String name() { return n; }
  public static Saw provider() {
    var s = new Saw();
    s.n = "made";
    return s;
  }
}
