import java.io.FileNotFoundException;
import java.io.IOException;

public class Allowed {
  public static void main(String[] args) throws IOException {
    Shelf shelf = new Locked();
    System.out.println(shelf.take().days);
    System.out.println(new Locked().take().pages);
  }
}

class Item {
  int days = 21;
}

class Book extends Item {
  int pages = 310;
}

class Shelf {
  protected Item take() throws IOException {
    return new Item();
  }
}

class Locked extends Shelf {
  @Override
  public Book take() throws FileNotFoundException {
    return new Book();
  }
}
