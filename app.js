/* 1 */

async function getGitHubUser(username) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if (response.ok === false) {
      throw new Error("User not found");
    }

    const user = await response.json();
    return user;
  } catch (error) {
    console.error(error.message);
  }
}

/* 2 */

class KCStore {
  constructor() {
    this.products = [];
  }

  addProduct(product) {
    this.products.push(product);
    return "Product added successfully";
  }

  viewProducts() {
    return this.products;
  }

  updateProduct(id, updatedDetails) {
    const product = this.products.find((product) => product.id === id);

    if (product === undefined) {
      return "Product not found";
    }

    Object.assign(product, updatedDetails);
    return "Product updated successfully";
  }

  deleteProduct(id) {
    const index = this.products.findIndex((product) => product.id === id);

    if (index === -1) {
      return "Product not found";
    }

    this.products.splice(index, 1);
    return "Product deleted successfully";
  }
}
